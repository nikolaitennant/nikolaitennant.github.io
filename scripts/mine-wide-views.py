"""Wider satellite views around each mine, in the frame of its 3D block.

Four squares per mine, all centred on the block and turned the way the block is (the block follows the scene's
UTM grid, which is up to a degree or two off true north):
  site     14 km    the same Sentinel-2 scene as the block
  local    48 km    the same scene
  region   340 km   Sentinel-2 cloudless 2016 (EOX, CC BY 4.0)
  country  2400 km  the same
Each is colour-matched to the level inside it and has a soft round edge baked in.

Run from the repository, with network access (it reads a few MB of public imagery):
  AWS_NO_SIGN_REQUEST=YES uv run --no-project --with rasterio --with numpy --with pillow \
    --with opencv-python-headless python scripts/mine-wide-views.py . public/models
"""
import io, json, math, sys, urllib.request, urllib.parse
import numpy as np, cv2, rasterio
from rasterio.windows import from_bounds
from rasterio.enums import Resampling
from rasterio.warp import transform as warp
from PIL import Image

repo, out = sys.argv[1], sys.argv[2]
SITES = [
    dict(id="escondida", lon=-69.073, lat=-24.271, km=6.1, date="2019-09-26", box=[-69.4, -24.55, -68.75, -24.0]),
    dict(id="highland-valley", lon=-121.046, lat=50.489, km=5.1, date="2019-08-04", box=[-121.5, 50.2, -120.6, 50.8]),
    dict(id="fimiston", lon=121.502, lat=-30.777, km=5.1, date="2019-09-28", box=[121.15, -31.05, 121.85, -30.5]),
]
LEVELS = [("site", 14, 768), ("local", 48, 768), ("region", 340, 768), ("country", 2400, 768)]
R = 6371.0

def scenes(site):
    body = json.dumps({"collections": ["sentinel-2-l2a"], "datetime": f"{site['date']}T00:00:00Z/{site['date']}T23:59:59Z",
                       "bbox": site["box"], "limit": 30}).encode()
    req = urllib.request.Request("https://earth-search.aws.element84.com/v1/search", body, {"Content-Type": "application/json"})
    found = json.load(urllib.request.urlopen(req, timeout=60))["features"]
    best = {}
    for f in found:  # one per tile: the least cloudy processing
        tile = f["id"].split("_")[1]
        if tile not in best or f["properties"]["eo:cloud_cover"] < best[tile]["properties"]["eo:cloud_cover"]:
            best[tile] = f
    return [([f["assets"][band]["href"] for band in ("red", "green", "blue")], f["properties"].get("proj:epsg")) for f in best.values()]

def read_square(urls, cx, cy, half, pixels):
    """A square of the scene's own grid, centred on (cx, cy) metres, mosaicked from every tile that covers it."""
    picture = np.zeros((pixels, pixels, 3), np.float32)
    for bands in urls:
        part = np.zeros_like(picture)
        for c, url in enumerate(bands):
            with rasterio.open(url) as src:
                window = from_bounds(cx - half, cy - half, cx + half, cy + half, src.transform)
                part[..., c] = src.read(1, window=window, out_shape=(pixels, pixels), boundless=True, fill_value=0,
                                        resampling=Resampling.average)
        empty = picture.min(axis=2) == 0
        picture[empty] = part[empty]
    return picture

QUANTILES = np.linspace(1, 99, 50)

def fit(source, target):
    """Per-channel curves that give source the spread of colours target has over the same place."""
    curves = []
    for c in range(3):
        s, t = source[..., c].astype(float).ravel(), target[..., c].astype(float).ravel()
        s = s[s > 0]
        curves.append((np.percentile(s, QUANTILES), np.percentile(t, QUANTILES)))
    return curves

def apply(picture, curves):
    out_ = np.empty(picture.shape, dtype=float)
    for c, (xs, ys) in enumerate(curves):
        v = picture[..., c].astype(float)
        lo = (ys[4] - ys[0]) / max(1e-6, xs[4] - xs[0])     # beyond the ends, carry on at the ends' slope
        hi = (ys[-1] - ys[-5]) / max(1e-6, xs[-1] - xs[-5])
        out_[..., c] = np.where(v < xs[0], ys[0] + (v - xs[0]) * lo, np.where(v > xs[-1], ys[-1] + (v - xs[-1]) * hi, np.interp(v, xs, ys)))
    return np.clip(out_, 0, 255).astype(np.uint8)

def wms(layer, west, south, east, north, width, height):
    q = urllib.parse.urlencode(dict(service="WMS", request="GetMap", version="1.1.1", layers=layer, styles="", srs="EPSG:4326",
                                    bbox=f"{west},{south},{east},{north}", width=width, height=height, format="image/jpeg"))
    data = urllib.request.urlopen("https://tiles.maps.eox.at/wms?" + q, timeout=120).read()
    return np.array(Image.open(io.BytesIO(data)).convert("RGB"))

def ortho_square(site, km, pixels, turn):
    """A square km across in an orthographic view centred on the mine, turned by `turn` degrees, from the mosaic."""
    half = km / 2
    span = np.linspace(-half, half, pixels) / R
    x, y = np.meshgrid(span, -span)
    t = math.radians(turn)
    x, y = x * math.cos(t) - y * math.sin(t), x * math.sin(t) + y * math.cos(t)
    rho = np.hypot(x, y)
    c = np.arcsin(np.clip(rho, 0, 1))
    lat0, lon0 = math.radians(site["lat"]), math.radians(site["lon"])
    with np.errstate(invalid="ignore", divide="ignore"):
        lat = np.arcsin(np.cos(c) * math.sin(lat0) + np.where(rho > 0, y * np.sin(c) * math.cos(lat0) / rho, 0))
        lon = lon0 + np.arctan2(x * np.sin(c), rho * math.cos(lat0) * np.cos(c) - y * math.sin(lat0) * np.sin(c))
    lat, lon = np.degrees(lat), np.degrees(lon)
    pad = (lat.max() - lat.min()) * 0.02
    west, east, south, north = lon.min() - pad, lon.max() + pad, lat.min() - pad, lat.max() + pad
    width = 2048
    height = int(round(width * (north - south) / (east - west) / max(0.2, math.cos(lat0))))
    height = max(256, min(2048, height))
    source = wms("s2cloudless", west, south, east, north, width, height)
    mx = ((lon - west) / (east - west) * width - 0.5).astype(np.float32)
    my = ((north - lat) / (north - south) * height - 0.5).astype(np.float32)
    return cv2.remap(source, mx, my, cv2.INTER_AREA if km > 1000 else cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

def feather(picture):
    n = picture.shape[0]
    span = np.linspace(-1, 1, n)
    r = np.hypot(*np.meshgrid(span, span))
    a = np.clip((1.0 - r) / 0.28, 0, 1)
    a = a * a * (3 - 2 * a)
    return np.dstack([picture, (a * 255).astype(np.uint8)])

report = {}
for site in SITES:
    urls = scenes(site)
    epsg = urls[0][1]
    hrefs = [u for u, e in urls if e == epsg]
    (cx,), (cy,) = warp("EPSG:4326", f"EPSG:{epsg}", [site["lon"]], [site["lat"]])
    # where exactly the block sits in the scene: match its picture against the scene at 10 m
    block = np.array(Image.open(f"{repo}/public/models/{site['id']}-satellite.webp").convert("RGB"))
    near = read_square(hrefs, cx, cy, 5000, 1000)
    grey = cv2.cvtColor(np.clip(near / 3000 * 255, 0, 255).astype(np.uint8), cv2.COLOR_RGB2GRAY)
    best = (-1, 0, 0, 0)
    for scale in np.arange(0.94, 1.0601, 0.01):
        side = int(round(site["km"] * 100 * scale))
        small = cv2.cvtColor(cv2.resize(block, (side, side), interpolation=cv2.INTER_AREA), cv2.COLOR_RGB2GRAY)
        score = cv2.matchTemplate(grey, small, cv2.TM_CCOEFF_NORMED)
        _, peak, _, (px, py) = cv2.minMaxLoc(score)
        if peak > best[0]:
            best = (peak, scale, px + side / 2, py + side / 2)
    peak, scale, bx, by = best
    east, north = (bx - 500) * 10, (500 - by) * 10  # the block's centre, metres from the listed coordinate
    cx, cy, km = cx + east, cy + north, site["km"] * scale
    # how far the scene's grid north is from true north at the block
    (lon2,), (lat2,) = warp(f"EPSG:{epsg}", "EPSG:4326", [cx], [cy + 1000])
    (lonc,), (latc,) = warp(f"EPSG:{epsg}", "EPSG:4326", [cx], [cy])
    turn = math.degrees(math.atan2((lon2 - lonc) * math.cos(math.radians(latc)), lat2 - latc))
    centre = dict(site, lon=lonc, lat=latc)
    report[site["id"]] = dict(match=round(float(peak), 3), scale=round(float(scale), 3), east_m=round(east), north_m=round(north),
                              block_km=round(km, 2), turn_deg=round(turn, 2), tiles=len(hrefs))
    raw = {}
    for name, wide, pixels in LEVELS:
        if name in ("site", "local"):
            raw[name] = read_square(hrefs, cx, cy, wide * 500, pixels)
            gap = raw[name].min(axis=2) == 0
            report[site["id"]][name + "_empty"] = round(float(gap.mean()), 4)
            if gap.any():
                raw[name][gap] = np.median(raw[name][~gap], axis=0)
        else:
            raw[name] = ortho_square(centre, wide, pixels, turn)

    def middle(picture, wide, inner_km):
        side = max(8, int(round(picture.shape[0] * inner_km / wide)))
        a = (picture.shape[0] - side) // 2
        return picture[a:a + side, a:a + side]

    # Colour, from the block outwards: each level's middle takes the colours of the level inside it, so the views
    # hand over to each other and to the block without a jump.
    n = int(round(km * 100))
    x0, y0 = int(round(bx - n / 2)), int(round(by - n / 2))
    scene = fit(near[y0:y0 + n, x0:x0 + n], block)
    done = {"local": apply(raw["local"], scene)}
    crushed = float((done["local"].min(axis=2) < 12).mean())
    report[site["id"]]["crushed"] = round(crushed, 3)
    done["site"] = apply(raw["site"], scene)
    if crushed < 0.25:
        done["region"] = apply(raw["region"], fit(middle(raw["region"], 340, 48), done["local"]))
        done["country"] = apply(raw["country"], fit(middle(raw["country"], 2400, 340), done["region"]))
        report[site["id"]]["colours"] = "the block's"
    else:
        # The block's contrast is set for the mine's bright ground and turns the land around it nearly black. So
        # the two widest views keep the mosaic's own colours, the closest keeps the block's (the block must sit on
        # it without a visible edge), and the one between is half way from one to the other.
        done["region"], done["country"] = raw["region"], raw["country"]
        natural = apply(raw["local"], fit(raw["local"], middle(raw["region"], 340, 48)))
        done["local"] = ((done["local"].astype(np.uint16) + natural) // 2).astype(np.uint8)
        report[site["id"]]["colours"] = "eased from the mosaic's to the block's"
    for name, wide, pixels in LEVELS:
        Image.fromarray(feather(done[name]), "RGBA").save(f"{out}/{site['id']}-{name}.webp", quality=80, method=6)
print(json.dumps(report, indent=1))
