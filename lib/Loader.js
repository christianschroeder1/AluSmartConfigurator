import { GLTFLoader } from '../three/GLTFLoader.js';

export class Loader {

  
  static Loadscene(modelname) {
    const loader = new GLTFLoader();

    return new Promise((resolve, reject) => {
      loader.load(
        "models/" + modelname + ".glb",
        (gltf) => {
          const model = gltf.scene;

          model.traverse((child) => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
            }
          });

          resolve(model);
        },
        undefined,
        (error) => reject(error)
      );
    });
  }

    static Loadmodel(scenename, objectname) {
    const loader = new GLTFLoader();

    return new Promise((resolve, reject) => {
      loader.load(
        "models/" + scenename + ".glb",
        (gltf) => {
          const model = gltf.scene.getObjectByName(objectname);
          model.position.set(0, 0, 0);

          model.traverse((child) => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
            }
          });

          resolve(model);
        },
        undefined,
        (error) => reject(error)
      );
    });
  }




  
}
