import gsap from "gsap";
import { loadModel } from "./loader";

const previewParams = {
  enableControls: false,
  position: {
    x: -17.39146229271757, y: 11.13178010929268, z: 4.895004482181752
  },
  lookAt: {
    x: -3.0360477934136867, y: 7.066843105771669, z: -3.1973996333993253
  }
}

const stepParams = [
  {
    enableControls: true,
    position: {
      x: -14,
      y: 12,
      z: 0
    },
    lookAt: {
      x: 0,
      y: 4,
      z: 0
    }
  },
  {
    enableControls: false,
    position: {
      x: -14.05964663872945, y: 11.328864456272361, z: 9.585628533820115
    },
    lookAt: {
      x: -3.829866851575404, y: 3.956276786732452, z: 0.1518298888837946
    }
  },
  {
    enableControls: false,
    position: {
      x: -17.494904171241615, y: 12.130836390922628, z: 8.204009577090705
    },
    lookAt: {
      x: -3.2124149608107055, y: 7.880271302879075, z: -4.013731264543388
    }
  },
  {
    enableControls: false,
    position: {
      x: -17.494904171241615, y: 12.130836390922628, z: 8.204009577090705
    },
    lookAt: {
      x: -3.2124149608107055, y: 7.880271302879075, z: -4.013731264543388
    }
  }
]

const MODELS_INFO=[
  {
    name: 'Ventus OK 300'
  },
  {
    name: 'Ventus OK 400'
  }
]

class ModelController{
  activeModel = 0;
  controls = null;
  camera = null;
  models = null;
  color1 = '#ffffff';
  color2 = '#ffffff';
  time = 0

  constructor(controls, camera, scene, environment) {
    this.controls = controls;
    this.camera = camera;
    this.loadToScene(scene, environment)
  }

  loadToScene(scene, environment){
    Promise.all([
      loadModel('3d/ventus500.glb'),
      loadModel('3d/ventus400.glb'),
    ]).then(models=>{
      models = models.map(el => el.scene)
      this.models = models
      this.onLoad()
      this.setupEnviroment(environment)
      this.showText(false)
      scene.add(...models)
    })
  }

  onLoad(){
    this.models[0].position.set(0, 4, 0)
    this.models[0].scale.set(2,2,2)
    this.models[1].position.set(0, 4, 20)
    this.models[1].scale.set(2,2,2)
    
    this.models[0].traverse((child)=>{
      if(child.isMesh) child.material.opacity = 0
    })
    this.models[1].traverse((child)=>{
      if(child.isMesh) child.material.opacity = 0
    })
    this.models[0].traverse((child)=>{
      if(child.isMesh && !child.name.includes('Text')) gsap.to(child.material, {opacity: 1, duration: 1})
    })
  }

  update(time){
    if(!this.models) return
    this.time = time 
    this.models.map((el)=>{
      el.position.x += Math.cos(time - Math.PI/4) * .005;
      el.position.z += Math.cos(time - Math.PI/4) * .005;
    })

  }

  setColors(color1, color2){
    if(!this.models) return
    this.color1 = color1
    this.color2 = color2
    this.models.map((model)=>{
      model.traverse(child => {
        if(child.isMesh && !child.name.includes('Text')){
          let newMat = child.material.clone();    
          let color = ['mesh_0001', 'Outer001'].includes(child.name) ? color2 : color1  
          newMat.color.set(color);
          child.material = newMat;
        }
      })
    })
  }

  runTransition(step){
    if(!this.camera || !this.controls) return
    
    let params = {}
    if(step<0) params = previewParams
    else params = stepParams[step]
    
    gsap.to(this.camera.position, {
      x: params.position.x,
      y: params.position.y,
      z: params.position.z,
      duration: 2,
      onUpdate: ()=>{
        this.controls.update()
      },
      onStart: ()=>{
        this.controls.enabled = false
      },
      onComplete: ()=>{
        this.controls.enabled = params.enableControls
      }
    })
    gsap.to(this.controls.target, {
      x: params.lookAt.x,
      y: params.lookAt.y,
      z: params.lookAt.z,
      ease: "back.out",
      duration: 2,
      onUpdate: ()=>{
        this.controls.update()
      },
      onStart: ()=>{
        this.controls.enabled = false
      },
      onComplete: ()=>{
        this.controls.enabled = params.enableControls
      }
    })
  }

  selectFirst(){
    if(!this.models) return
    this.activeModel = 0
    gsap.to(this.models[0].position, {x: 0, y: 4, z: 0})
    gsap.to(this.models[1].position, {x: 0, y: 4, z: 20})
    this.models[0].traverse((child)=>{
      if(child.isMesh) gsap.to(child.material, {opacity: 1})
    })
    this.models[1].traverse((child)=>{
      if(child.isMesh) gsap.to(child.material, {opacity: 0})
    })
    
  }

  selectSecond(){
    if(!this.models) return
    this.activeModel = 1
    gsap.to(this.models[0].position, {x: 0, y: 4, z: -20})
    gsap.to(this.models[1].position, {x: 0, y: 4, z: 0})
    this.models[0].traverse((child)=>{
      if(child.isMesh) gsap.to(child.material, {opacity: 0})
    })
    this.models[1].traverse((child)=>{
      if(child.isMesh) gsap.to(child.material, {opacity: 1})
    })
  }

  showText(show){
    if(!this.models) return
    this.models.map((model)=>{
      model.traverse(child => {
        if(child.name.includes('Text')){
          gsap.to(child.material, {opacity: show?1:0})
        }
      })
    })
  }

  
  setupEnviroment(environment){
    if(!this.models) return
    this.models.map((model)=>{
      model.traverse(child => {
        if(child.isMesh){
          child.castShadow = true
          child.receiveShadow = true;
          child.material.envMap = environment
          child.material.transparent = true
          child.userData.originalMaterial = child.material
        }
      })
    })
  }

  getActiveModel(){
    return MODELS_INFO[this.activeModel]
  }
}

export default ModelController