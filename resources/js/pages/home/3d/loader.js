import { DRACOLoader } from '@three/loaders/DRACOLoader'
import { GLTFLoader } from '@three/loaders/GLTFLoader'
import { OBJLoader } from '@three/loaders/OBJLoader'
import { MTLLoader } from '@three/loaders/MTLLoader'


//gltf loaders
const dracoLoader = new DRACOLoader();
const gltfLoader = new GLTFLoader();
dracoLoader.setDecoderConfig({ type: 'js' });
dracoLoader.setDecoderPath('3d/');
gltfLoader.setDRACOLoader(dracoLoader)

//obj loaders
const objLoader = new OBJLoader()
const mtlLoader = new MTLLoader()

async function loadModel(path){
  return new Promise((resolve, reject)=>{
    gltfLoader.load(path, 
      (data) => resolve(data),
      (progress)=>{},
      (error) => reject(error)
    )
  })
}

async function loadObjModel(modelPath, mtlPath){
  return new Promise((resolve, reject)=>{
    mtlLoader.load(mtlPath, 
      (materials) => {
        materials.preload()
        objLoader.setMaterials(materials)
        objLoader.load(modelPath, 
          (data) => resolve(data),
          (progress)=>{},
          (error) => reject(error)
        )
      },
      (progress)=>{},
      (error) => reject(error)
    )
  })
}

export {loadModel, loadObjModel}