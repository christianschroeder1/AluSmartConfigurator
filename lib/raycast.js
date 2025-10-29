import * as THREE from '../three/three.module.js';

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let selectedobject = null;

function onPointerClick(event) {
    const canvas = document.getElementById('renderwindow'); // your canvas
    const rect = canvas.getBoundingClientRect(); // get canvas position & size

    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
}

export function Raycast(scene,camera){
    raycaster.setFromCamera( pointer, camera );
	const intersects = raycaster.intersectObjects( scene.children );
	for ( let i = 0; i < intersects.length; i ++ ) {
	    //intersects[ i ].object.material.color.set( 0xff0000 );
    // console.log(intersects[i].object.name);
    selectedobject = intersects[i].object;
    document.getElementById("h1").innerHTML=selectedobject.name;
	}
    
}




window.addEventListener('pointerdown', onPointerClick);