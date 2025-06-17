import { useEffect, useRef, useState } from 'react';
import { AmbientLight, Clock, MathUtils, Mesh, Vector3, PMREMGenerator, PCFSoftShadowMap, Scene, WebGLRenderer, PerspectiveCamera, AxesHelper } from '@three/src/Three';
import { Sky } from '@three/examples/jsm/objects/Sky.js';
import { OrbitControls } from '@three/examples/jsm/controls/OrbitControls';
import { gsap } from 'gsap';
import Navigation from './navigation';
import SelectModel from './steps/select-model'
import SelectColor from './steps/select-color'
import SendForm from './steps/send-form'
import ModelController from './ModelController';
import { createGrassMaterial, ground, instancedGeometry } from './lib';

//clock
const clock = new Clock()

//renderer
const renderer = new WebGLRenderer( { antialias: true, alpha: true } );
renderer.setPixelRatio( 1 );
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.shadowMap.enabled = true
renderer.shadowMap.type = PCFSoftShadowMap
renderer.outputColorSpace = "srgb"
renderer.autoClear = false;


//scene
const scene = new Scene();

//camera
const camera = new PerspectiveCamera( 45, window.innerWidth/window.innerHeight, 1, 1000 );
camera.position.set( -6, 4, 0 );
scene.add( camera );


//controls
const controls = new OrbitControls( camera, renderer.domElement );
controls.enabled = false
controls.maxPolarAngle = 1.621671839505486
controls.maxDistance = 16.97317420694473
controls.minDistance = 9.171625902377851
controls.update();


//helpers
const axesHelper = new AxesHelper( 5 );
scene.add( axesHelper );

//sky
const sky = new Sky();
sky.scale.setScalar( 5000 );
const phi = MathUtils.degToRad( 90-2.8 );
const theta = MathUtils.degToRad( 132 );
let sunPosition = new Vector3().setFromSphericalCoords( 1, phi, theta );
sky.material.uniforms.sunPosition.value = sunPosition;
scene.add(sky)

//light
const ambientLight = new AmbientLight(0xffffff, 0.5); 
scene.add(ambientLight);

//enviroment
const pmremGenerator = new PMREMGenerator( renderer );
const environment = pmremGenerator.fromScene( scene ).texture;

//load models
let mc = new ModelController(controls, camera, scene, environment)

const STEPS = [
  {
    name: 'Выбор модели',
    component: <SelectModel selectFirst={()=>{mc.selectFirst()}} selectSecond={()=>{mc.selectSecond()}}></SelectModel>,
  },
  {
    name: 'Выбор цвета',
    component: <SelectColor setColors={(color1, color2)=>{mc.setColors(color1, color2)}}></SelectColor>,
  },
  {
    name: 'Отправка заявки',
    component: <SendForm 
        modelName={mc.getActiveModel().name} 
        color1={mc.color1}
        color2={mc.color2}
      ></SendForm>,
  },
  {
    name: '',
    component: 'Спасибо, что выбрали Ventus Fresh!',
  },
]

//########################################################################
function Component(){

  const ref = useRef(null)
  const [step, setStep] = useState(-1)
  const [grassMaterial, setGrassMaterial] = useState(null)
  const [isPreview, setIsPreview] = useState(true)

  useEffect(()=>{
    // window.addEventListener('keydown', ()=>{
    //   console.log(`camera.position`, camera.position);
    //   console.log(`controls.target`, controls.target);
    // })
    onResize()
    initGrass()
    window.addEventListener('resize', onResize)
    ref.current.appendChild(renderer.domElement)
    renderer.setAnimationLoop( animate );
    return ()=>{ window.removeEventListener('resize', onResize) }
  }, [])

  useEffect(()=>{
    renderer.setAnimationLoop( animate );
  }, [grassMaterial, step])


  function animate() {
    renderer.render( scene, camera )
    if(grassMaterial) grassMaterial.uniforms.time.value = clock.getElapsedTime()
    mc.update(clock.getElapsedTime())
    controls.update()
  }

  function initGrass(){
    let _grassMaterial = createGrassMaterial(camera)
    _grassMaterial.uniforms.sunDirection.value = sunPosition
    setGrassMaterial(_grassMaterial)
    const grass = new Mesh(instancedGeometry, _grassMaterial);
    grass.position.set(0,0,0)
    scene.add(grass)
    scene.add(ground)
  }

  useEffect(()=>{
    // mc.showText(!isPreview)
    STEPS.map((el,i)=>{
      gsap.to(`.step-${i}`, { opacity: isPreview?0:1,
        onStart: (el)=>{
          gsap.to(`.step-${i}`, { display: 'initial' })
        },
        onComplete: (el)=>{
          gsap.to(`.step-${i}`, { display: isPreview?'none':'initial' })
        }
      })
    })
    STEPS.map((el,i)=>{
      gsap.to(`.step-navigation`, { opacity: isPreview?0:1,
        onStart: (el)=>{
          gsap.to(`.step-navigation`, { display: 'initial' })
        },
        onComplete: ()=>{
          gsap.to(`.step-navigation`, { display: isPreview?'none':'initial' })
        }
       })
    })
    STEPS.map((el,i)=>{
      gsap.to(`.step-preview`, { opacity: isPreview?1:0,
        onStart: (el)=>{
          gsap.to(`.step-preview`, { display: 'initial' })
        },
        onComplete: (el)=>{
          gsap.to(`.step-preview`, { display: isPreview?'initial':'none' })
        }
       })
    })
    let event = new CustomEvent(isPreview?'initPreview':'initCatalogue')
    dispatchEvent(event)
  }, [isPreview])


  useEffect(()=>{
    mc.runTransition(step)
    if(step<0){
      setIsPreview(true)
      return
    }
    STEPS.map((el,i)=>{
      gsap.to(`.step-${i}`, { opacity: step==i?1:0 })
    })

    gsap.to('.step-navigation__progress', { '--progress': step*50+'%', 
      duration: .001,
      onStart:()=>{
        STEPS.map((el,i)=>{
          const element = document.getElementsByClassName(`step-navigation__item__block-${i}`)[0]
          if(!element) return
          if(i<step){
            element.classList.remove('active')
            element.classList.add('passed')
          }
          else if(i>step){
            element.classList.remove('active')
            element.classList.remove('passed')
          }
        })
      },
      onComplete:()=>{
        STEPS.map((el,i)=>{
          const element = document.getElementsByClassName(`step-navigation__item__block-${i}`)[0]
          if(!element) return
          if(i==step){
            element.classList.add('active')
            element.classList.remove('passed')
          }
        })
      } 
    })
  }, [step])

  function onResize(){
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize( window.innerWidth, window.innerHeight);
    setProgressWidth()
  }

  function setProgressWidth(){
    const progressBar = document.getElementById('step-navigation__progress')
    let width = 0
    STEPS.map((el, i)=>{
      if(i == STEPS.length-1) return
      let step = document.getElementById('step-navigation__item-'+i)
      width += (i==0||i==STEPS.length-2)?step.clientWidth/2:step.clientWidth
    })
    progressBar.style.width = width+'px'
  }
  
  return (
    <>
      <div ref={ref} className={`viewport ${step==0?'controls':''}`}></div>

      <div className='position-absolute step-preview' style={{left: '3rem', top: '5rem', padding: '0 2rem', zIndex: isPreview?20:1}}>
        <div className='d-flex flex-column'>
          <h1 className='title mb-4'>VENTUS<br/>FRESH</h1>
          <button className='catalogue-button' onClick={()=>{setIsPreview(false)}}>
            Перейти в каталог
          </button>
        </div>
      </div>
      <div className='step-preview position-absolute' style={{right: '3rem', top: '5rem', padding: '0 2rem', zIndex: isPreview?20:1}}>
        <p className='preview-text'>Lorem Ipsum - это текст-"рыба", часто используемый в печати и вэб-дизайне. Lorem Ipsum является стандартной "рыбой" для текстов на латинице с начала XVI века.</p>
      </div>

      
        {STEPS.map((el,i)=>{
          return (
            <div className={`step step-${i} ${step==i?'active':''}`}>
              {el.component}
            </div>
          )
        })}

        <div className='position-absolute d-flex justify-content-center flex-column step-navigation' style={{bottom: '5%', zIndex: isPreview?1:20}}>
          <Navigation
            onNextClick={(el)=>{
              if(el==STEPS.length-1) window.dispatchEvent(new CustomEvent('sendForm'))
              else if(el==STEPS.length-2) window.dispatchEvent(new CustomEvent('validateForm'))
            }}
            onPrevClick={(el)=>{
              if(el==STEPS.length-2) window.dispatchEvent(new CustomEvent('validateForm'))
              else window.dispatchEvent(new CustomEvent('enableNext')) 
            }}
            events={['initCatalogue', 'initPreview', 'enableNext', 'disableNext']}
            minVal={-1}
            maxVal={STEPS.length-1}
            setCurrentIndex={setStep}
            wrapperStyle={{display: 'flex', gap: '2rem', justifyContent: 'center'}}
            prevButton={{
              title: 'Назад',
              className:'step-navigation__button step-navigation__button_prev',
              style: {visibility: 'visible'},
              alt: 'Предыдущий шаг'
            }}
            nextButton={{
              title: step==STEPS.length-2?'Отправить':'Далее',
              className:'step-navigation__button step-navigation__button_next',
              style: {visibility: 'visible'},
              alt: 'Следующий шаг'
            }}
          ></Navigation>
          <div className='d-flex position-relative justify-content-center' style={{width: '470px'}}>
            <div className='step-navigation__progress' id='step-navigation__progress'></div>
            {STEPS.map((el, i)=>{
              if(i == STEPS.length-1) return
              return (<div className='step-navigation__item' id={`step-navigation__item-${i}`}>
                <div className={`step-navigation__item__block step-navigation__item__block-${i}`}></div>
                <p className='step-navigation__item__name'>{el.name}</p>
              </div>)
            })}
          </div>
        </div>

    </>
  )
}

export default Component