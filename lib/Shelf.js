import {Loader} from './Loader.js';
import { Vector3 } from '../three/three.module.js';
import * as THREE from '../three/three.module.js';

export class Shelf{
    modules = [];
    width = 0;

    constructor(modules){
        this.modules = modules;
    }

    static Defaultset() {

        const module = new Module(80,100,31,"Ohne-Klappenfach");

        return new Shelf([module]);
    }

    
    static Emptyset() {
        console.log("yeah!")

        return new Shelf([]);
    }


    Addmodule(){
        const newmodule = new Module(80,100,31,"Ohne-Klappenfach");
        this.modules.push(newmodule);

    }


    Changeattribute2(string){
        
        const args = string.split('#');
        const index = args[0];
        const attribute = args[1];
        const value = args[2];


        if(attribute == "width"){
            this.modules[index].width = value;
        }
        else if(attribute == "height"){
            this.modules[index].height = value;

        }
        else if(attribute == "depth"){
            this.modules[index].depth = value;

        }        
        else if(attribute == "gate"){
            this.modules[index].gate = value;

        }  

        console.log(this.modules[index]);



        console.log("index: "+index+" attribute: "+attribute+" value: "+value);

    }








    //Loads the meshes of the set into the scene
    async Loadobjects(scene){
        const parent = new THREE.Object3D();
        let workwidth = 0;

        //Load the modules


        for (const module of this.modules) {
            //load left tower
            const modelstring = module.width +"cm-"+module.height+"cm-"+module.depth+"cm-"+module.gate;
            console.log(modelstring);

            const modulemesh = await this.Placeobject(modelstring,new Vector3(workwidth,0,0),scene);
            console.log("loaded");
            parent.add(modulemesh);
            workwidth += module.width/100;
        }

        this.width = workwidth;

        scene.add(parent);
        
        return parent;
    }

    async Placeobject(mesh, position, scene){
        const model = await Loader.Loadmodel("AluSmart Aufstellungen",mesh);
        scene.add(model);
        model.position.set(position.x, position.y, position.z);
        return model;
    }
}

class Module{

    width = 0;
    height = 0;
    depth = 0;
    gate = 0;
    constructor(width, height, depth, gate){
        this.width = width;
        this.height = height;
        this.depth = depth;
        this.gate = gate;
    }
  
}


window.Removemodule = Shelf.Removemodule;