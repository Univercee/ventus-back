import { useEffect, useRef, useState } from 'react';
import { CubeTextureLoader, AnimationMixer, Clock, DoubleSide, HemisphereLight, MeshPhysicalMaterial, PCFSoftShadowMap, Scene, WebGLRenderer } from '@three/src/Three';

//consts
const clock = new Clock();

//
let error = false

//renderer
const renderer = new WebGLRenderer( { antialias: true, alpha: true } );
renderer.setPixelRatio( 1 );
renderer.setClearColor(0xdddddd)
renderer.setSize( window.innerWidth, window.outerHeight );
renderer.shadowMap.enabled = true
renderer.shadowMap.type = PCFSoftShadowMap
renderer.outputColorSpace = "srgb"

//scene
const scene = new Scene();

const hemiLight = new HemisphereLight( 0xffffff, 0xffffff, 0.6 );
hemiLight.color.setHSL( 0.6, 0.75, 0.5 );
hemiLight.groundColor.setHSL( 0.095, 0.5, 0.5 );
hemiLight.position.set( 0, 500, 0 );
scene.add( hemiLight );

const cubemap = new CubeTextureLoader()
.setPath( '3d/cubemap/' )
.load( [
      'px.jpg',
      'nx.jpg',
      'py.jpg',
      'py.jpg',
      'nz.jpg',
      'nz.jpg'
    ] );
scene.background = cubemap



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
    if(!gltf) return
    const _model = gltf.scene;
    const calizStella_mat = new MeshPhysicalMaterial({
      metalness: .99,
      roughness: .1,
      envMap: cubemap,
      envMapIntensity: .1,
      transparent: true,
      opacity: .1,
      side: DoubleSide,
    })
    _model.traverse(child => {
      child.castShadow = true
      if(child.isLight){
        child.shadow.mapSize.width = 1024*4;
        child.shadow.mapSize.height = 1024*4;
        child.shadow.bias = -0.0001
        child.intensity = .4
      }
      if(child.isMesh){
        child.receiveShadow = true;
        child.material.envMap = cubemap
        if(!child.name.includes('Filter')) child.material.alphaTest = true
        if(child.name.includes('Glass')){
          child.material = calizStella_mat
        }
      }
      child.userData.originalMaterial = child.material 
    })

    const _mixer = new AnimationMixer(gltf.scene)
    const _action = _mixer.clipAction(gltf.animations[0])
    _action.play()
    _action.paused = true
    setModel(_model)
    setAction(_action)
    setMixer(_mixer)
    setCamera(gltf.cameras[0])

  }, [gltf])

  useEffect(()=>{
    onResize()
    window.removeEventListener('resize', onResize)
    window.addEventListener('resize', onResize)
    renderer.setAnimationLoop( animate );
  }, [camera])

  useEffect(()=>{
    if(!model) return
    onModelLoad()
    scene.add(model)
    const offsetTop = document.getElementById('preview').offsetTop
    updateAnimation(offsetTop/animationContainerHeight)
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

  function onModelLoad(){
    // document.getElementById('model-container').style.zIndex = ''
    document.getElementById('preview').style.backgroundImage = ''
    scene.onBeforeRender = function(renderer, scene, camera, geometry, material, group) {
      onModelRender()
    }
  }

  function onModelRender(){
    const el = document.getElementById('model-status-message')
    if(el) el.remove()
  }

  return <>
    {!error && <>
      <div ref={ref} className='model__viewport' style={{'--color': 'white'}}></div>
    </>}
  </>
}

export default Component