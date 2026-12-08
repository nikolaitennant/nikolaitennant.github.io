// The 3D mine blocks the globe's tour shows: each is one .glb file, a satellite image draped over
// terrain. The camera circles the block; the model itself never moves. Kept in plain JavaScript
// because three ships no type declarations; mineBlocks.d.ts describes what this exports.

import { Box3, Group, HemisphereLight, PerspectiveCamera, Scene, Vector3, WebGLRenderer } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const rad = Math.PI / 180;

export async function createMineBlocks(canvas, urls) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  scene.add(new HemisphereLight(0xffffff, 0x777777, 3));
  const camera = new PerspectiveCamera(24, 1, 0.1, 40);
  const loader = new GLTFLoader();
  const anisotropy = renderer.capabilities.getMaxAnisotropy();
  let blocks;
  try {
    blocks = await Promise.all(
      urls.map(async (url) => {
        const gltf = await loader.loadAsync(url);
        const size = new Box3().setFromObject(gltf.scene).getSize(new Vector3());
        gltf.scene.traverse((node) => {
          if (node.material?.map) node.material.map.anisotropy = anisotropy;
        });
        const block = new Group();
        block.add(gltf.scene);
        block.userData.unit = 1 / size.x; // every block is drawn one unit wide
        block.visible = false;
        scene.add(block);
        return block;
      }),
    );
  } catch (error) {
    renderer.dispose();
    throw error;
  }
  const target = new Vector3(0, 0.03, 0);

  return {
    resize(side, ratio) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(side, side, false);
    },
    // phi is the angle down from vertical and theta the turn about the vertical axis, in degrees;
    // distance is how far away the camera sits, in block widths.
    render({ index, scale, phi, theta, distance }) {
      blocks.forEach((block, i) => {
        block.visible = i === index;
        if (block.visible) block.scale.setScalar(block.userData.unit * scale);
      });
      const p = phi * rad,
        a = theta * rad;
      camera.position.set(distance * Math.sin(p) * Math.sin(a), target.y + distance * Math.cos(p), distance * Math.sin(p) * Math.cos(a));
      camera.lookAt(target);
      renderer.render(scene, camera);
    },
    dispose() {
      renderer.dispose();
    },
  };
}
