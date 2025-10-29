import * as THREE from '../three/three.module.js';
import {Light,} from './classes.js';

export function Setup(container, animate) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75,container.clientWidth / container.clientHeight,0.1,1000);
  const renderer = new THREE.WebGLRenderer({ alpha: true });
  

  // Reflection Map
  const loader = new THREE.TextureLoader();
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  loader.load('HDRI.jpg', (texture) => {
    texture.mapping = THREE.EquirectangularReflectionMapping;
    const envMap = pmremGenerator.fromEquirectangular(texture).texture;

    scene.environment = envMap;
    //scene.background = texture;

    texture.dispose();
    pmremGenerator.dispose();
  });


  new Light(0xFFFFFF, 1, new THREE.Vector3(5, 2, 20), true,scene);

  //scene.background = texture;


  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setAnimationLoop(animate);
  container.appendChild(renderer.domElement);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  let camempty = new THREE.Object3D();
  camempty.add(camera);
  camera.position.set(-1, 1, 5);
  camera.zoom = 3;
  camera.updateProjectionMatrix()
  camera.lookAt(0,1,0)



  return { scene, camera, renderer, camempty};
}



