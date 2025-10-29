import * as THREE from '../three/three.module.js';

const canvas = document.getElementById('renderwindow');
let mousedown = false;

let x = 0;
let y = 0;

let lastx = 0;
let lasty = 0;

let mom = [0,0];



function onMouseDown(event) {
    mousedown = true;
    lastx = x;
    lasty = y;
} 

function onMouseMove(event) {
    const rect = canvas.getBoundingClientRect();

    x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    if (mousedown) {
        mom[0] -= x - lastx;
        mom[1]-= y - lasty;

        lastx = x;
        lasty = y;
    }

    
}

function onMouseUp(event){
    mousedown = false;
}



export function Mouseview() {
    // sanfte Dämpfung
    mom[0] *= 0.9;
    mom[1] *= 0.9;

    return mom;
}

// Eventlistener
canvas.addEventListener('mousedown', onMouseDown);
canvas.addEventListener('mouseup', onMouseUp);
canvas.addEventListener('mousemove', onMouseMove);
