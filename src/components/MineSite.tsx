"use client";

import { createElement, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Minus, Plus, RotateCcw, X } from "lucide-react";
import type { MineSite as Site } from "@/data/mineSites";
import GhostGuide from "./ghost/GhostGuide";
import GhostArtwork from "./ghost/GhostArtwork";

type TerrainViewer = HTMLElement & {
  zoom: (steps: number) => void;
  cameraOrbit: string;
  jumpCameraToGoal: () => void;
};
const orbit = "26deg 39deg 90%";

// `origin` is where on the page the view grows out of and shrinks back into: the globe.
export default function MineSite({ site, onClose, origin }: { site: Site; onClose: () => void; origin?: () => DOMRect | undefined }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const model = useRef<TerrainViewer>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [asking, setAsking] = useState(false);
  const image = "/models/" + site.id + "-satellite.webp";
  useEffect(() => {
    const el = dialog.current;
    if (el) {
      el.showModal();
      // The view grows out of the globe. A modal dialog sits in the middle of the window, so the globe's offset
      // from the middle is how far the view starts from its place.
      const from = origin?.();
      if (from) {
        el.style.setProperty("--from-x", from.left + from.width / 2 - window.innerWidth / 2 + "px");
        el.style.setProperty("--from-y", from.top + from.height / 2 - window.innerHeight / 2 + "px");
        el.style.setProperty("--from-scale", String(Math.max(0.25, Math.min(1, from.width / el.offsetWidth))));
      }
      el.dataset.motion = "in";
    }
    let active = true;
    import("@google/model-viewer")
      .then(() => {
        if (active) setReady(true);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const el = model.current;
    if (!el) return;
    const fail = () => setFailed(true),
      show = () => setLoaded(true);
    el.addEventListener("error", fail);
    el.addEventListener("load", show);
    return () => {
      el.removeEventListener("error", fail);
      el.removeEventListener("load", show);
    };
  }, [ready]);
  // Closing plays the opening backwards, then the dialog closes and the globe takes over.
  function shut() {
    const el = dialog.current;
    if (!el?.open || el.dataset.motion === "out") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return el.close();
    el.dataset.motion = "out";
    window.setTimeout(() => el.close(), 230);
  }

  return (
    <dialog ref={dialog} data-pip-view={site.id} className="mine-dialog" aria-labelledby="mine-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        shut();
      }}
    >
      <header className="mine-heading">
        <div>
          <p className="work-credit">{site.region}</p>
          <h3 id="mine-title">{site.name}</h3>
        </div>
        <button aria-label="Close mine view" onClick={shut}>
          <X size={22} />
        </button>
      </header>
      <div className="mine-layout">
        <div>
          <div className="mine-scene" data-loaded={loaded || undefined}>
            {/* The flat image stands in only if the model fails or is slow to arrive; the model fades in over it. */}
            {(failed || !loaded) && (
              <img className="mine-poster" data-wait={!failed || undefined} src={image} alt={"Satellite view of " + site.name} />
            )}
            {ready &&
              !failed &&
              createElement("model-viewer", {
                ref: model,
                src: "/models/" + site.id + ".glb",
                alt: "Interactive satellite terrain of " + site.name,
                "camera-controls": true,
                "touch-action": "pan-y",
                "interaction-prompt": "none",
                "disable-pan": true,
                "camera-orbit": orbit,
                "min-camera-orbit": "auto 3deg 34%",
                "max-camera-orbit": "auto 82deg 155%",
                "shadow-intensity": "0.24",
                exposure: "1",
                "tone-mapping": "neutral",
              })}
            {ready && !failed && (
              <div className="mine-view-controls">
                <button aria-label="Zoom mine in" onClick={() => model.current?.zoom(1)}>
                  <Plus size={16} />
                </button>
                <button aria-label="Zoom mine out" onClick={() => model.current?.zoom(-1)}>
                  <Minus size={16} />
                </button>
                <button
                  aria-label="Reset terrain view"
                  onClick={() => {
                    if (model.current) model.current.cameraOrbit = orbit;
                  }}
                >
                  <RotateCcw size={15} />
                </button>
              </div>
            )}
          </div>
          <p className="mine-view-hint">
            {failed ? "Satellite image" : "Drag to orbit · Pinch to zoom"}{" "}
            <span>{site.width} across · Terrain height ×1.6</span>
          </p>
        </div>
        <div className="mine-info">
          <p className="work-credit">{site.measure}</p>
          <p className="mine-capacity">{site.capacity}</p>
          <p>{site.unit}</p>
          <dl>
            <div>
              <dt>Commodity</dt>
              <dd>{site.commodity}</dd>
            </div>
            <div>
              <dt>Operator</dt>
              <dd>{site.operator}</dd>
            </div>
          </dl>
          <p className="mine-context">{site.context}</p>
          <a className="work-link" href={site.source}>
            {site.reporting} <ArrowUpRight aria-hidden="true" size={13} />
          </a>
        </div>
      </div>
      <details className="mine-ask" onToggle={event => setAsking(event.currentTarget.open)}>
        <summary><svg className="visit-character" viewBox="0 0 160 132" aria-hidden="true"><GhostArtwork /></svg> Ask Pip about this mine</summary>
        {asking && <GhostGuide mine={site.id} />}
      </details>
      <div className="mine-foot">
        <button className="work-link" onClick={shut}>
          <ArrowLeft size={14} aria-hidden="true" /> Back to globe
        </button>
        <details>
          <summary>Imagery and terrain credits</summary>
          <p>
            Contains modified Copernicus Sentinel-2 data from {site.date}. Surface elevations come from the
            GLO-30 dataset. The imagery and elevation survey capture different dates.
          </p>
          <p>
            Produced using Copernicus WorldDEM-30 © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH
            2014–2018 provided under COPERNICUS by the European Union and ESA, all rights reserved. The
            organisations in charge of the Copernicus programme by law or by delegation do not incur any
            liability for any use of the Copernicus WorldDEM-30.{" "}
            <a href="https://registry.opendata.aws/copernicus-dem/">Terrain source</a>.
          </p>
        </details>
      </div>
    </dialog>
  );
}
