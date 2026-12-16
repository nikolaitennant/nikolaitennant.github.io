// A lightweight colour treatment for the interactive clock. The automatic
// playback path uses the finished film rendered on the Mac.
const fragment = `#version 300 es
precision highp float;
uniform sampler2D film;
uniform vec4 light;
uniform float horizon;
uniform vec2 lantern;
in vec2 uv;
out vec4 pixel;

void main() {
  vec3 source = texture(film, uv).rgb;
  float night = light.x;
  float warmth = light.y;
  float luminance = dot(source, vec3(.21, .72, .07));
  float sky = smoothstep(.20, .74, luminance + source.b - source.r)
            * (1. - smoothstep(horizon * .8, horizon + .08, uv.y));
  float facing = 1. - abs(uv.x - mix(.83, .17, light.z));
  vec3 warm = source * vec3(1.12, .93, .79) + vec3(.05, .027, .012) * facing;
  vec3 glow = mix(vec3(.35, .53, .73), vec3(1., .69, .46),
                  smoothstep(0., horizon, uv.y) * (.58 + .42 * facing));
  vec3 evening = mix(warm, glow * (.56 + luminance * .6), sky * .8);
  vec3 dark = vec3(.009, .014, .027) + vec3(.19, .24, .32) * pow(luminance, 1.28);
  dark += sky * vec3(.01, .024, .054);
  vec3 lit = mix(mix(source, evening, warmth), dark, smoothstep(.0, .98, night));
  if (lantern.x > 0.) {
    vec2 offset = (uv - lantern) * vec2(142., 118.);
    float distance2 = dot(offset, offset);
    float beam = exp2(-distance2 * 2.9) + .09 * exp2(-distance2 * .24);
    lit += beam * vec3(1., .7, .32) * smoothstep(.05, .89, night);
    // Preserve the pale lettering and its reflection over the dark water.
    if (uv.y > .81 && abs(uv.x - .5) < .14) {
      lit = mix(lit, source, night * .62 * smoothstep(.4, .87, luminance));
    }
  }
  pixel = vec4(lit, 1.);
}`;
// Solar altitude for 21 June in London. Checkpoints from SolarLight, at
// five-minute intervals around sunrise and sunset, in local minutes.
const dawn = [
  [0.0, 1.0], [0.0, 1.0], [0.0, 0.9998], [0.0, 0.99], [0.0, 0.9661], [0.0, 0.9289],
  [0.0, 0.8792], [0.0228, 0.8181], [0.0958, 0.7472], [0.2094, 0.6681], [0.3525, 0.5827], [0.5119, 0.4934],
  [0.673, 0.4027], [0.8194, 0.3133], [0.9332, 0.2285], [0.9947, 0.1516], [1.0, 0.0863], [1.0, 0.0366],
  [1.0, 0.0067], [1.0, 0.0], [1.0, 0.0], [1.0, 0.0], [1.0, 0.0], [1.0, 0.0],
  [0.9975, 0.0], [0.9802, 0.0], [0.9476, 0.0], [0.9013, 0.0], [0.8429, 0.0], [0.7745, 0.0],
  [0.6979, 0.0], [0.6152, 0.0], [0.5288, 0.0], [0.4409, 0.0], [0.354, 0.0], [0.2707, 0.0],
  [0.1936, 0.0], [0.1255, 0.0], [0.0693, 0.0], [0.0279, 0.0], [0.0043, 0.0], [0.0, 0.0],
  [0.0, 0.0],
];
const dusk = [
  [0.0, 0.0], [0.0, 0.0], [0.0043, 0.0], [0.0278, 0.0], [0.0691, 0.0], [0.1253, 0.0],
  [0.1933, 0.0], [0.2704, 0.0], [0.3537, 0.0], [0.4406, 0.0], [0.5285, 0.0], [0.6149, 0.0],
  [0.6976, 0.0], [0.7742, 0.0], [0.8427, 0.0], [0.9011, 0.0], [0.9475, 0.0], [0.9801, 0.0],
  [0.9975, 0.0], [1.0, 0.0], [1.0, 0.0], [1.0, 0.0], [1.0, 0.0], [1.0, 0.0],
  [1.0, 0.0066], [1.0, 0.0364], [1.0, 0.0861], [0.9948, 0.1513], [0.9336, 0.2282], [0.82, 0.3129],
  [0.6737, 0.4023], [0.5126, 0.493], [0.3532, 0.5823], [0.2101, 0.6677], [0.0962, 0.7468], [0.023, 0.8178],
  [0.0, 0.8789], [0.0, 0.9287], [0.0, 0.966], [0.0, 0.9899], [0.0, 0.9997], [0.0, 1.0],
  [0.0, 1.0],
];

// Source coordinates sampled four times per second in this particular 15s cut.
const lampTrack = [
  [0.681250, 0.393519], [0.676042, 0.393519], [0.671875, 0.393519], [0.666667, 0.393519], [0.661458, 0.393519],
  [0.656771, 0.393519], [0.652083, 0.393519], [0.646875, 0.393519], [0.641667, 0.393519], [0.636458, 0.393519],
  [0.631250, 0.393519], [0.627083, 0.393519], [0.621875, 0.393519], [0.616667, 0.393519], [0.611458, 0.393519],
  [0.606250, 0.393519], [0.601562, 0.393519], [0.596875, 0.393519], [0.591667, 0.393519], [0.586458, 0.393519],
  [0.581250, 0.393519], [0.576042, 0.394444], [0.570833, 0.394444], [0.565625, 0.394444], [0.560417, 0.394444],
  [0.555208, 0.394444], [0.550000, 0.395370], [0.544792, 0.395370], [0.539062, 0.395370], [0.533854, 0.395370],
  [0.528646, 0.395370], [0.522917, 0.395370], [0.517708, 0.395370], [0.512500, 0.395370], [0.507292, 0.395370],
  [0.501563, 0.395370], [0.495833, 0.395370], [0.490625, 0.395370], [0.485417, 0.395370], [0.480208, 0.395370],
  [0.473958, 0.396296], [0.468750, 0.396296], [0.463021, 0.396296], [0.457292, 0.396296], [0.452083, 0.396296],
  [0.445833, 0.396296], [0.440625, 0.396296], [0.434375, 0.396296], [0.429167, 0.396296], [0.423438, 0.396296],
  [0.417708, 0.396296], [0.412500, 0.396296], [0.406250, 0.396296], [0.401042, 0.396296], [0.395313, 0.396296],
  [0.389583, 0.396296], [0.383854, 0.396296], [0.378125, 0.396296], [0.371875, 0.396296], [0.366667, 0.396296]
];

export function filmLight(canvas: HTMLCanvasElement, horizon: number, lighthouse: boolean) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
  if (!gl) return null;
  const program = gl.createProgram()!;
  function compile(type: number, source: string) {
    const shader = gl!.createShader(type)!;
    gl!.shaderSource(shader, source);
    gl!.compileShader(shader);
    if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) throw Error(gl!.getShaderInfoLog(shader) || "Film lighting unavailable");
    gl!.attachShader(program, shader);
    gl!.deleteShader(shader);
  }
  compile(gl.VERTEX_SHADER, `#version 300 es
    out vec2 uv;
    void main() {
      vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
      gl_Position = vec4(p * 2. - 1., 0., 1.);
      uv = vec2(.05 + .9 * p.x, 1. - p.y);
    }`);
  compile(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program) || "Film lighting unavailable");
  gl.useProgram(program);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const lantern = gl.getUniformLocation(program, "lantern");
  const light = gl.getUniformLocation(program, "light");
  gl.uniform1f(gl.getUniformLocation(program, "horizon"), horizon);
  return {
    paint(source: HTMLVideoElement | HTMLImageElement, minute: number) {
      const morning = minute < 720;
      const table = morning ? dawn : dusk;
      const n = Math.min(table.length - 1, Math.max(0, (minute - (morning ? 205 : 1150)) / 5));
      const i = Math.floor(n), t = n - i;
      const mix = (c: number) => table[i][c] * (1-t) + (table[i+1] ?? table[i])[c] * t;
      if (lighthouse) {
        const time = source instanceof HTMLVideoElement ? source.currentTime : 0;
        const frame = time * 4 - .5;
        const j = Math.max(0, Math.min(lampTrack.length - 2, Math.floor(frame)));
        const lamp = (c: number) => lampTrack[j][c] + (frame-j)*(lampTrack[j+1][c] - lampTrack[j][c]);
        gl.uniform2f(lantern, lamp(0), lamp(1));
      }
      gl.uniform4f(light, mix(1), mix(0), +morning, 0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    close() {
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
  };
}
