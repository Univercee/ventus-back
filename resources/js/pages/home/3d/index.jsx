import ReactDOM from 'react-dom/client';
import Scene from './scene.jsx'
import Loader from '@components/loader/index.jsx';
import { DRACOLoader } from '@three/loaders/DRACOLoader'
import { GLTFLoader } from '@three/loaders/GLTFLoader'
import { useEffect, useState } from 'react';

//consts
const SLIDE_HEIGHT = window.innerHeight*2.5
const CONTAINER_HEIGHT = 2 * SLIDE_HEIGHT

//path
const isMobile = window.innerWidth < 768
const modelPath = isMobile?'3d/mobile.glb':'3d/desktop.glb'

//loaders
const dracoLoader = new DRACOLoader();
const gltfLoader = new GLTFLoader();
dracoLoader.setDecoderConfig({ type: 'js' });
dracoLoader.setDecoderPath('3d/');
gltfLoader.setDRACOLoader(dracoLoader)


function Component(){
  const [gltf, setGltf] = useState(null)
  const [loadProgress, setLoadProgress] = useState(0)

  useEffect(()=>{
    loadModel()
  }, [])

  function loadModel(){
    gltfLoader.load(
      modelPath,
      (_gltf)=>{
        setGltf(_gltf)
      },
      (xhr) => {
        setLoadProgress(Math.floor(xhr.loaded / xhr.total * 100));
      }
    )
  }

  function getModelStatus(){
    if(loadProgress < 100) return `Загрузка 3D`
    else return `Отрисовка 3D`
  }

  return (
    <>
      <div id='model-status-message'>
        <Loader color={'#eee'}></Loader>
        <p style={{color: '#eee', fontSize: '16px'}}>{getModelStatus()}</p>
        {loadProgress<100 && <p style={{color: '#eee', fontSize: '16px'}}>{loadProgress}%</p>}
      </div>
      <Scene gltf={gltf} animationContainerHeight={CONTAINER_HEIGHT}></Scene>
    </>
  )
}

const root = ReactDOM.createRoot(document.getElementById('model-container'));
root.render(
  <Component></Component>
);

export default Component