import * as THREE from '../three/three.module.js';

export class Light{
  color = 0xffffff;
  intensity = 1;
  position = new THREE.Vector3(0,0,0);
  castshadow = false;

  constructor(c,i,p,cs,sc){
    this.color = c;
    this.intensity = i;
    this.position = p;
    this.castshadow = cs;
    this.scene = sc;
    this.Addlight(this.scene);
  }


  Addlight(scene){

    const newlight = new THREE.DirectionalLight(this.color,this.intensity);
    newlight.position.copy(this.position);
    newlight.castShadow = this.castshadow;
    scene.add(newlight);

  }

}