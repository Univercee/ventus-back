
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const dracoLoader = new DRACOLoader();
const gltfLoader = new GLTFLoader();
dracoLoader.setDecoderConfig({ type: 'js' });
dracoLoader.setDecoderPath('3d/');
gltfLoader.setDRACOLoader(dracoLoader)

function loadGltf(modelPath){
  return new Promise((resolve, reject)=>{
    gltfLoader.load(
      modelPath,
      (_gltf)=>{
        resolve(_gltf)
      },
      (xhr)=>{},
      (error)=>{
        reject(error)
      }
    )
  })
}

export { loadGltf }
