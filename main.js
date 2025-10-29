import * as THREE from './three/three.module.js';
import {Loader} from './lib/Loader.js';
import { Setup } from './lib/Setup.js';
import { Shelf } from './lib/Shelf.js';
import {Mouseview} from'./lib/controls.js';
import {Raycast} from './lib/raycast.js';
import * as Ui from './lib/ui.js';


//Setup scene
let { scene, camera, renderer ,camempty} = Setup( document.getElementById('renderwindow'), animate);



//load the set
let shelf = Shelf.Defaultset();
let shelfObject;

// const allsets = await Loader.Loadmodel("AluSmart Aufstellungen","125cm-150cm-41cm-Ohne-Klappenfach");
// scene.add(allsets);

Setupshelf();


//Animate
function animate() {

  if (camempty){
    camempty.rotation.y += Mouseview()[0]/10;
    camera.lookAt(shelf.width/2,1,0)
  }
  // Raycast(scene,camera)
  renderer.render(scene, camera);
}

async function Setupshelf(){  
  // shelf = Shelf.Emptyset();
  scene.remove(shelfObject);
  shelfObject = await shelf.Loadobjects(scene);
  scene.add(shelfObject);
  camempty.position.set(shelf.width/2,0,0);
  if (shelf.modules.length > 0)
    Ui.modulepanels(shelf);
}
window.Setupshelf = Setupshelf;



function Removemodule(index){  
  shelf.modules.splice(index,1);
  Setupshelf();
}
window.Removemodule = Removemodule;



function Addmodule(){
  shelf.Addmodule();
  Setupshelf();
}
window.Addmodule = Addmodule;



function Changeattribute(string){
    console.log(string);
    shelf.Changeattribute2(string);
    Setupshelf();
}
window.Changeattribute = Changeattribute;

function Zoom(fac){
  
  camera.zoom += fac*0.5;

  if(camera.zoom < 0.5)
    camera.zoom = 0.5;
  if(camera.zoom > 10)
    camera.zoom = 9.5;  
  
  console.log(camera.zoom);
  camera.updateProjectionMatrix()

}
window.Zoom = Zoom;