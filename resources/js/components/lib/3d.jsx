import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { AnimationMixer } from 'three';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import UseAnimations from "react-useanimations";
import maximizeMinimize2 from 'react-useanimations/lib/maximizeMinimize2'
import lottie from "lottie-web";
import zoomOut from '@components/animations/zoom-out.json'
import zoomIn from '@components/animations/zoom-in.json'

//consts
const clock = new THREE.Clock();
const mixers = []

  
function isMobile(){
  return window.innerWidth<=768
}

const CONFIGS = {
  desktop: {
    normal: {
      cameraDirection: new THREE.Vector3(1, .8, 3).normalize(),
      cameraNearPosition: 3.26,
      cameraFarPosition: 20,
      cameraMiddlePosition: 10,
      minCameraDistance: 3.4,
      maxCameraDistance: 20,
      fogNear: 1,
      fogFar: 8,
      maxPolarAgle: Math.PI*7/13,
    },
    fullscreen: {
      cameraDirection: new THREE.Vector3(1, .8, 3).normalize(),
      cameraNearPosition: 3.26,
      cameraFarPosition: 20,
      cameraMiddlePosition: 10,
      minCameraDistance: 3.4,
      maxCameraDistance: 5,
      fogNear: 1,
      fogFar: 8,
      maxPolarAgle: Math.PI*7/13,
    }
  },
  mobile: {
    normal: {
      cameraDirection: new THREE.Vector3(1, .8, 1.5).normalize(),
      cameraNearPosition: 4,
      cameraFarPosition: 20,
      cameraMiddlePosition: 10,
      minCameraDistance: 3.4,
      maxCameraDistance: 20,
      fogNear: 1,
      fogFar: 8,
      maxPolarAgle: Math.PI/2,
    },
    fullscreen: {
      cameraDirection: new THREE.Vector3(1, .8, 1.5).normalize(),
      cameraNearPosition: 4,
      cameraFarPosition: 20,
      cameraMiddlePosition: 10,
      minCameraDistance: 3.4,
      maxCameraDistance: 10,
      fogNear: 3,
      fogFar: 14,
      maxPolarAgle: Math.PI/2,
    }
  }
}
const INITIAL_CONFIG = isMobile()?CONFIGS.mobile.normal:CONFIGS.desktop.normal

//loaders
const textureLoader = new THREE.TextureLoader().setPath( '3d/img/' );

//error check
let error = false

//renderer
const renderer = new THREE.WebGLRenderer( { antialias: true, alpha: true } );
renderer.setPixelRatio( window.devicePixelRatio );
renderer.setSize( window.innerWidth, (window.outerHeight-80) );
renderer.setClearColor( 0xffffff, 1 ); // the default
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;


//scene
const scene = new THREE.Scene();
scene.fog = new THREE.Fog( 0xffffff, INITIAL_CONFIG.fogNear, INITIAL_CONFIG.fogFar );

//camera
const camera = new THREE.PerspectiveCamera( 40,  1, 1, 100 );
camera.position.set(
  INITIAL_CONFIG.cameraDirection.x*INITIAL_CONFIG.cameraFarPosition,
  INITIAL_CONFIG.cameraDirection.y*INITIAL_CONFIG.cameraFarPosition,
  INITIAL_CONFIG.cameraDirection.z*INITIAL_CONFIG.cameraFarPosition
);
scene.add(camera)

//textures
const filenames = [ 'disturb.jpg' ];
const textures = { none: null };
for ( let i = 0; i < filenames.length; i ++ ) {
  const filename = filenames[ i ];
  const texture = textureLoader.load( filename );
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.repeat.set( 5, 5 );
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  textures[filename] = texture;
}

//controls
const controls = new OrbitControls( camera, renderer.domElement );
controls.enablePan = false;
controls.enableZoom = true;
controls.enableDamping = true;
controls.enabled = false
controls.minDistance = INITIAL_CONFIG.minCameraDistance;
controls.maxDistance = INITIAL_CONFIG.maxCameraDistance;
controls.update();

// renderer.domElement.addEventListener('mousemove', function(e){
//   let scale = -0.01;
//   camera.rotateY( e.movementX * scale );
//   camera.rotateX( e.movementY * scale ); 
//   camera.rotation.z = 0; //this is important to keep the camera level..
// })

//light
let spotLight = new THREE.SpotLight( 0xffffff, 100 );
  spotLight.position.set( 0, 5, 0 );
  spotLight.angle = Math.PI / 3;
  spotLight.penumbra = 1;
  spotLight.decay = 2;
  spotLight.distance = 0;

  spotLight.castShadow = true;
  spotLight.shadow.mapSize.width = 1024*4;
  spotLight.shadow.mapSize.height = 1024*4;
  spotLight.shadow.camera.near = 1;
  spotLight.shadow.camera.far = 10;
  spotLight.shadow.focus = .8;
  scene.add(spotLight)

let spotLight2 = new THREE.SpotLight( 0xffffff, 100 );
  spotLight2.position.set( -10, -1, 10 );
  spotLight2.angle = Math.PI / 2;
  spotLight2.penumbra = 1;
  spotLight2.decay = 2;
  spotLight2.distance = 0;
  scene.add(spotLight2)

let spotLight3 = new THREE.SpotLight( 0xffffff, 100 );
  spotLight3.position.set( 10, -1, 3 );
  spotLight3.angle = Math.PI / 2;
  spotLight3.penumbra = 1;
  spotLight3.decay = 2;
  spotLight3.distance = 0;
  scene.add(spotLight3)


//floor
const floorGeometry = new THREE.CircleGeometry( 15, 5 );
const floorMaterial = new THREE.MeshLambertMaterial ({
  // map: textures[ 'disturb.jpg' ],    
  envMap: scene.background,      
  combine: THREE.MixOperation,     
  reflectivity: 1   
})
const floorMesh = new THREE.Mesh( floorGeometry, floorMaterial );
  floorMesh.position.set( 0, -1, 0 );
  floorMesh.rotation.x = - Math.PI / 2;
  floorMesh.receiveShadow = true;
  scene.add( floorMesh );


//particles
const pStep = 1
const maxSize = 6
const minSize = 3
for(let i=minSize; i<maxSize; i+=pStep) {
  const pGeometry = new THREE.SphereGeometry(i,Math.PI*i*1.5, Math.PI*i*1.5)
  const pMaterial = new THREE.PointsMaterial({
    color: 0x001F60,
    size: 2,
    sizeAttenuation: false
  })
  const particles = new THREE.Points(pGeometry, pMaterial)
  scene.add(particles)
}


//########################################################################
function Component({gltf}){
  const ref = useRef(null)
  const [fullscreenEnabled, setFullscreenEnabled] = useState(false)
  const [playAnimation, setPlayAnimation] = useState(true)
  const [showUI, setShowUI] = useState(false)
  const [config, setConfig] = useState(INITIAL_CONFIG)

  useEffect(()=>{
    window.addEventListener('resize', onResize)
    renderer.setAnimationLoop( animate );
    ref.current.appendChild(renderer.domElement)
    return ()=>{
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(()=>{
    const _model = gltf.scene;
    _model.scale.set( 0.05, 0.05, 0.05 );
    _model.position.set(_model.position.x, -.5, _model.position.z)
    _model.rotateY(Math.PI*5/12);
    scene.add(_model)
    _model.traverse(function (child) {
      if (child.isMesh) {
        child.castShadow = true;
      }
    });
    let mixer = new AnimationMixer(_model)
    mixer.clipAction( gltf.animations[0] ).play();
    mixers.push(mixer)
    setTimeout(()=>{
      setShowUI(true)
    }, 2000)
  }, [])

  useEffect(()=>{
    lottie.loadAnimation({
      container: document.getElementById("zoomOut"),
      renderer: "svg",
      loop: false,
      autoplay: false,
      animationData:  zoomOut,
    });
    lottie.loadAnimation({
      container: document.getElementById("zoomIn"),
      renderer: "svg",
      loop: false,
      autoplay: false,
      animationData:  zoomIn
    });
  }, [showUI])

  useEffect(()=>{
    renderer.setAnimationLoop( animate );
  }, [playAnimation])

  useEffect(()=>{
    fullscreenEnabled ? onFullscreenEnabled() : onFullscreenDisabled()
    window.removeEventListener('resize', onResize)
    window.addEventListener('resize', onResize)
  }, [fullscreenEnabled])

  useEffect(()=>{
    scene.fog = new THREE.Fog( 0xffffff, config.fogNear, config.fogFar );
    controls.minDistance = config.minCameraDistance;
    controls.maxDistance = config.maxCameraDistance;
    controls.maxPolarAngle = config.maxPolarAgle;
  }, [config])

  function animate() {
    controls.update();
    const time = clock.getElapsedTime();
    gltf.scene.position.y += Math.cos( time ) * 0.0001;
    gltf.scene.position.x += Math.sin( time ) * 0.0001;
    if(playAnimation) mixers.forEach(mixer => mixer.update(clock.getDelta()))
    renderer.render( scene, camera );
  }

  function onResize(){
    if(fullscreenEnabled){
      renderer.setSize( window.innerWidth, window.outerHeight );
      camera.aspect = window.innerWidth / window.outerHeight;
		  camera.updateProjectionMatrix();
      setConfig(isMobile()?CONFIGS.mobile.fullscreen:CONFIGS.desktop.fullscreen) 
    }
    else {
      renderer.setSize( window.innerWidth, (window.outerHeight-80));
      camera.aspect = window.innerWidth/(window.outerHeight-80);
      camera.updateProjectionMatrix();
      setConfig(isMobile()?CONFIGS.mobile.normal:CONFIGS.desktop.normal)
    }
  }

  function f_zoomIn(){ 
    camera.position.sub(camera.position.clone().normalize())
  }
  
  function f_zoomOut(){
    camera.position.add(camera.position.clone().normalize())
  }

  function onFullscreenEnabled(){
    onResize()
    gsap.to( controls.target, {
      duration: 2,
      ease: "power4.out",
      x: 0,
      y: 0,
      z: 0,
      onUpdate: function () {
        controls.update();
      }
    } );
    gsap.to( camera.position, {
      duration: 2,
      ease: "power4.out",
      x: config.cameraDirection.x*config.cameraMiddlePosition,
      y: config.cameraDirection.y*config.cameraMiddlePosition,
      z: config.cameraDirection.z*config.cameraMiddlePosition,
      onUpdate: ()=>{
        controls.update();
      },
      onComplete: ()=>{
        controls.enabled = true
        ref.current.style.cursor = 'move';
      }
    } );
  }

  function onFullscreenDisabled(){
    onResize()
    controls.enabled = false
    ref.current.style.cursor = 'auto';
    gsap.to( controls.target, {
      duration: 2,
      ease: "power4.out",
      x: -1,
      y: -1,
      z: 0,
      onUpdate: ()=>{
        controls.update();
      },
    } );
    gsap.to( camera.position, {
      duration: 2,
      ease: "power4.out",
      x: config.cameraDirection.x*config.cameraNearPosition,
      y: config.cameraDirection.y*config.cameraNearPosition,
      z: config.cameraDirection.z*config.cameraNearPosition,
      onUpdate: ()=>{
        controls.update();
      },
    } );
  }

  return <>
    {!error && <>
      <div className={`model__viewport ${fullscreenEnabled?'fullscreen':''}`}>
        <div ref={ref} className='model__viewport-model' style={{'--color': 'white'}}></div>
      </div>
      {showUI && <div className={`model__ui appear  ${fullscreenEnabled?'fullscreen':''}`}>
        <div className='model__ui__btn' onClick={f_zoomOut}>
          <div id='zoomOut' style={fullscreenEnabled?{}:{visibility: 'hidden'}}></div>
        </div>
        <div className='model__ui__btn' style={fullscreenEnabled?{}:{visibility: 'hidden'}} onClick={f_zoomIn}>
          <div id='zoomIn' style={{stroke: 'white'}}></div>
        </div>
        <div className='model__ui__btn'>
          <UseAnimations onClick={()=>{setFullscreenEnabled(f => !f)}} animation={maximizeMinimize2} size={32} />
        </div>
      </div>}
      {/* <div className={`mask model__mask`}></div> */}
    </>}
  </>
}

export default Component