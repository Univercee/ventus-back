import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { GUI } from 'three/examples/jsm/libs/lil-gui.module.min';
import { useEffect, useRef, useState } from 'react';

//consts
const clock = new THREE.Clock();

//
let envMap;
let error = false

//renderer
const renderer = new THREE.WebGLRenderer( { antialias: true, alpha: true } );
renderer.setPixelRatio( 1 );
renderer.setClearColor(0xdddddd)
renderer.setSize( window.innerWidth, window.outerHeight );
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1
renderer.outputColorSpace = "srgb"

//scene
const scene = new THREE.Scene();
const pmremGenerator = new THREE.PMREMGenerator( renderer );

const hemiLight = new THREE.HemisphereLight( 0xffffff, 0xffffff, 0.6 );
hemiLight.color.setHSL( 0.6, 0.75, 0.5 );
hemiLight.groundColor.setHSL( 0.095, 0.5, 0.5 );
hemiLight.position.set( 0, 500, 0 );
scene.add( hemiLight );

const dirLight = new THREE.DirectionalLight( 0xffffff, 1 );
dirLight.position.set( -1, 0.75, 1 );
dirLight.position.multiplyScalar( 50);
// scene.add( dirLight );

dirLight.castShadow = true;
dirLight.shadowMapWidth = dirLight.shadowMapHeight = 1024*2;

// const loader = new THREE.TextureLoader();
// const texture = loader.load(
//   '3d/hdri.jpg',
//   () => {
//     texture.ex
//     texture.mapping = THREE.EquirectangularReflectionMapping;
//     texture.colorSpace = THREE.SRGBColorSpace;
//     scene.background = texture;
//   });

// const texture = new THREE.CubeTextureLoader()
//   .setPath( '3d/cubemap_1/' )
//   .load( [
//     'px.png',
//     'nx.png',
//     'py.png',
//     'ny.png',
//     'pz.png',
//     'nz.png'
//   ] );

// scene.background = texture

const hdriLoader = new RGBELoader()
hdriLoader.load( '3d/hdri.hdr', function ( texture ) {
  envMap = pmremGenerator.fromEquirectangular( texture ).texture;
  texture.dispose(); 
  scene.environment = envMap
  scene.background = envMap
} );



//########################################################################
function Component({gltf, animationContainerHeight}){
  const ref = useRef(null)
  const [action, setAction] = useState(false)
  const [model, setModel] = useState(null)
  const [mixer, setMixer] = useState(null)
  const [camera, setCamera] = useState(null)

  useEffect(()=>{
    onResize()
    window.addEventListener('resize', onResize)
    renderer.setAnimationLoop( animate );
    ref.current.appendChild(renderer.domElement)
    return ()=>{
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(()=>{
    const _model = gltf.scene;
    const calizStella_mat = new THREE.MeshPhysicalMaterial({
      metalness: .99,
      roughness: .1,
      envMap: envMap,
      envMapIntensity: .1,
      transparent: true,
      opacity: .1,
      side: THREE.DoubleSide,
    })
    _model.traverse(child => {
      child.castShadow = true
      if(child.isLight){
        child.shadow.mapSize.width = 1024*4;
        child.shadow.mapSize.height = 1024*4;
        child.shadow.bias = -0.0001
        child.intensity = .2
      }
      if(child.isMesh){
        child.receiveShadow = true;
        if(!child.name.includes('Filter')) child.material.alphaTest = true
        if(child.name.includes('Glass')){
          child.material = calizStella_mat
        }
      }
    })

    const _mixer = new THREE.AnimationMixer(gltf.scene)
    const _action = _mixer.clipAction(gltf.animations[0])
    _action.play()
    _action.paused = true
    setModel(_model)
    setAction(_action)
    setMixer(_mixer)
    setCamera(gltf.cameras[0])
  }, [])

  useEffect(()=>{
    onResize()
    window.removeEventListener('resize', onResize)
    window.addEventListener('resize', onResize)
    renderer.setAnimationLoop( animate );
  }, [camera])

  useEffect(()=>{
    if(!model) return
    scene.add(model)
    window.addEventListener('scroll', (e)=>{
      const offsetTop = document.getElementById('preview').offsetTop
      updateAnimation(offsetTop/animationContainerHeight)
    })
  }, [model])

  useEffect(()=>{
    renderer.setAnimationLoop( animate );
  }, [action])

  function updateAnimation(frame){
    action.time = frame * action._clip.duration
  }

  function animate() {
    if(mixer){
      mixer.update(clock.getDelta())
    }  
    if(camera) renderer.render( scene, camera );
  }

  function onResize(){
    if(camera) {
      camera.aspect = window.innerWidth/window.outerHeight;
      camera.updateProjectionMatrix();
    }
    renderer.setSize( window.innerWidth, window.outerHeight);
  }

  return <>
    {!error && <>
      <div className={`model__viewport`}>
        <div ref={ref} className='model__viewport-model' style={{'--color': 'white'}}></div>
      </div>
      <div className={`mask model__mask`}></div>
    </>}
  </>
}

export default Component