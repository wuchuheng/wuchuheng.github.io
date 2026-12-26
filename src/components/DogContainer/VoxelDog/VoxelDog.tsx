import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { loadGLTFModel } from "./lib/model";

export function mountDog(container: HTMLDivElement) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  scene.add(new THREE.AmbientLight(0xcccccc, 1));
  const scale = container.clientHeight * 0.005 + 4.8;
  const camera = new THREE.OrthographicCamera(
    -scale,
    scale,
    scale,
    -scale,
    0.01,
    50000
  );
  camera.position.set(12, 10, 16);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(-0.5, 1.2, 0);
  controls.autoRotate = true;
  controls.enableZoom = false;

  let disposed = false;
  let visible = false;
  let frame = 0;

  function animate() {
    controls.update();
    renderer.render(scene, camera);
    frame = requestAnimationFrame(animate);
  }

  function updatePlayback() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) animate();
  }

  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  });
  const resize = new ResizeObserver(() => {
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  function stop() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    visibility.disconnect();
    resize.disconnect();
    document.removeEventListener("visibilitychange", updatePlayback);
    controls.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  }

  loadGLTFModel(scene, "/dog.glb", { receiveShadow: false, castShadow: false })
    .then(() => {
      if (disposed) return;
      renderer.setSize(container.clientWidth, container.clientHeight);
      controls.update();
      renderer.render(scene, camera);
      container.appendChild(renderer.domElement);
      resize.observe(container);
      visibility.observe(container);
      document.addEventListener("visibilitychange", updatePlayback);
    })
    .catch((error) => {
      stop();
      console.warn("Using the static dog preview.", error);
    });

  return stop;
}
