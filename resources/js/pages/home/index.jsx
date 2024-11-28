import Header from '@layout/header'
import Footer from '@layout/footer'
import Preview from '@components/sections/preview'
import Advantages from '@components/sections/advantages'
import Complectation from '@components/sections/complectation'
import Colors from '@components/sections/colors'
import Service from '@components/sections/service'
import Partners from '@components/sections/partners'
import Documents from '@components/sections/Documents'
import Form from '@components/sections/form'
import ReactDOM from 'react-dom/client';
import { useEffect, useState } from 'react'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'

//path
const isMobile = window.innerWidth < 768
const modelPath = isMobile?'3d/model_mobile.glb':'3d/model.glb'

//loaders
const dracoLoader = new DRACOLoader();
const gltfLoader = new GLTFLoader();
dracoLoader.setDecoderConfig({ type: 'js' });
dracoLoader.setDecoderPath('3d/');
gltfLoader.setDRACOLoader(dracoLoader)


function Page(){
  const [gltf, setGltf] = useState(null)
  const [showHeader, setShowHeader] = useState(true)
  const [showHeaderBgPosition, setShowHeaderBgPosition] = useState(0)
  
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
    <>
      {gltf && <>    
        {showHeader && <Header className='appear' showHeaderBgPosition={showHeaderBgPosition}></Header>}
        <main style={{paddingTop: 0}}>
          <Preview gltf={gltf} setShowHeaderBgPosition={setShowHeaderBgPosition}></Preview>
          <Advantages></Advantages>
          {/* <Complectation></Complectation> */}
          <Colors></Colors>
          <Service></Service>
          <Partners></Partners>
          <Documents></Documents>
          <Form></Form>
        </main>
        <Footer></Footer>
      </>}
    </>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Page></Page>
);

export default Page