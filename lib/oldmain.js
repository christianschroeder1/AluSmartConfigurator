import * as THREE from './three.module.js';
import { GLTFLoader } from '../three/GLTFLoader.js';
import {Light,} from './classes.js';
//get container
const container = document.getElementById('renderwindow');

//Setup scene
let scene, camera, renderer;
let loadbutton, dropdown,ydistslider ,zdistslider;

Setupscene();


let model;
Loadmodel('sho-bot.glb');

//Add Ambientlight
const ambient = new THREE.AmbientLight(0xffffff,0.0);
scene.add(ambient);

// Add lights
const lights = [
  new Light(0xFFB69B, 1, new THREE.Vector3(5, 10, 5), true),
  new Light(0x9BFFFF, 1, new THREE.Vector3(-20, 5, 50), false)
];
for (let index = 0; index < lights.length; index++) {
  Addlight(lights[index]);
}


let clicking;
let lastMouse = { x: 0, y: 0 };
let mouseSpeed = { x: 0, y: 0 };
let momentum = {x: 0, y: 0};
let ydist = 2;
let zdist = 2;


window.addEventListener('resize', onWindowResize, false);

ydistslider.addEventListener('input', (event) => {
    ydist = parseFloat(event.target.value);
});
zdistslider.addEventListener('input', (event) => {
    zdist = parseFloat(event.target.value);
});

container.addEventListener('mousedown', (event) => {
    const rect = container.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;
    if (event.button === 0)
      clicking = true;
});
container.addEventListener('mouseup', (event) => {
  if (event.button === 0)
    clicking = false;
});

container.addEventListener('mousemove', (event) => {
    const rect = container.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;

    mouseSpeed.x = (offsetX - lastMouse.x)/rect.width;
    mouseSpeed.y = (offsetY - lastMouse.y)/rect.height;
    lastMouse.x = offsetX;
    lastMouse.y = offsetY;
});

container.addEventListener('wheel', (event) => {
    event.preventDefault(); // optional: verhindert Scrollen der Seite

    zdist += event.deltaY/100; // deltaY: vertikales Scrollen
});

container.addEventListener('touchstart', (event) => {
      clicking = true;
});
container.addEventListener('touchend', () => {
    clicking = false;
});
container.addEventListener('touchmove', (event) => {
    const rect = container.getBoundingClientRect();
    const offsetX = event.touches[0].clientX - rect.left;
    const offsetY = event.touches[0].clientY - rect.top;

    // Geschwindigkeit = Delta seit letztem Event
    mouseSpeed.x = (offsetX - lastMouse.x)/20000;
    mouseSpeed.y = (offsetY - lastMouse.y)/20000;

    lastMouse.x = offsetX;
    lastMouse.y = offsetY;
});

loadbutton.addEventListener("click", function() {
  scene.remove(model);
  const modelname = dropdown.options[dropdown.selectedIndex].textContent;
  console.log(modelname);
  Loadmodel(modelname+".glb");
});


function animate() {
//cube.rotation.x += 0.01;

camera.position.z = zdist;
camera.position.y =ydist;

  if (clicking){
    momentum.x += mouseSpeed.x;
    momentum.y += mouseSpeed.y;
  }

  momentum.x *= 0.95;
  momentum.y *= 0.95;


  if (model) {    
      model.rotation.y += momentum.x;
      model.rotation.x += momentum.y/2;
  }

  renderer.render(scene, camera);
}


function Addlight(light){

  const newlight = new THREE.DirectionalLight(light.color,light.intensity);
  newlight.position.copy(light.position);
  newlight.castShadow = light.castshadow;
  scene.add(newlight);
}

function Setupscene() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(  75,  container.clientWidth / container.clientHeight,  0.1,  1000,);
  renderer = new THREE.WebGLRenderer({alpha: true});
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setAnimationLoop(animate);
  container.appendChild(renderer.domElement);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap; // default THREE.PCFShadowMap

  //Elements


  ydistslider = document.getElementById('ydistslider');
  zdistslider = document.getElementById('zdistslider');
  dropdown = document.getElementById('dropdown');
  loadbutton = document.getElementById('loadbutton')

}

function Loadmodel(modelname){
  

  const loader = new GLTFLoader();
  loader.load("models/"+modelname, (gltf) => {
    model = gltf.scene;

    model.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;     // wirft Schatten
        child.receiveShadow = true; // empfängt normalerweise nicht
      }
    });

    scene.add(model);
  });

  
}

function onWindowResize() {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
}