import ReactDOM from 'react-dom/client';
import Scene from '@components/lib/3d/scene.jsx'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import { useEffect, useState } from 'react';

//consts
const SLIDE_HEIGHT = window.innerHeight*2.5
const CONTAINER_HEIGHT = 2 * SLIDE_HEIGHT

//path
const isMobile = window.innerWidth < 768
const modelPath = isMobile?'3d/model_mobile.glb':'3d/model.glb'

//loaders
const dracoLoader = new DRACOLoader();
const gltfLoader = new GLTFLoader();
dracoLoader.setDecoderConfig({ type: 'js' });
dracoLoader.setDecoderPath('3d/');
gltfLoader.setDRACOLoader(dracoLoader)


function Component(){
  const [gltf, setGltf] = useState(null)

  useEffect(()=>{
    loadModel()
  }, [])

  function loadModel(){
    gltfLoader.load(
      modelPath,
      (_gltf)=>{
        setGltf(_gltf)
      },
    )
  }

  return (
    <Scene gltf={gltf} animationContainerHeight={CONTAINER_HEIGHT}></Scene>
  )
}

const root = ReactDOM.createRoot(document.getElementById('model-container'));
root.render(
  <Component></Component>
);

export default Component