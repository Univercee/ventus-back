import Section from '@layout/section';
import { ShadowButton } from '@components/buttons'
import { useEffect, useState } from 'react';

function Preview({setShowHeaderBgPosition}) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(()=>{
    onResize()
    window.addEventListener('resize', onResize)
    loadScript('/build/js/model.js', false, true)
    // Promise.allSettled([loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js', true),
    //   loadScript('https://cdn.rawgit.com/mrdoob/three.js/master/examples/js/loaders/DRACOLoader.js', true),
    //   loadScript('https://cdn.rawgit.com/mrdoob/three.js/master/examples/js/loaders/GLTFLoader.js', true)
    // ]).then(()=>{
    //   loadScript('/build/js/model.js', false, true)
    // })

    return ()=>{
      window.removeEventListener('resize', onResize)
    }
  }, [])

  function loadScript(path, waitToLoad, defer = false) {
    return new Promise((resolve, reject) => {
        const scriptTag = document.createElement('script');
        scriptTag.src = path;
        scriptTag.defer = defer
        if (waitToLoad) {
            scriptTag.async = true;
            document.body.appendChild(scriptTag);
            scriptTag.onload = () => { resolve(); }
        } else {
            document.body.appendChild(scriptTag);
            resolve();
        }
    });
  }

  function onResize(){
    setIsMobile(window.innerWidth < 768)
  }

  return (
    <Section id="preview" sectionClassName="preview">
      <div className='w-100' style={{maxHeight: '1000px', position: 'absolute', height: isMobile?'100svh':'85svh'}} id='model-container'>{/* model renders here */}</div> 
      <div className='preview__slide'>
        <div className='d-flex flex-column gap-2'>
          <div className="preview__slide__title-wrapper mb-4">
            <div className='flag'>
              <div className='d-flex gap-1 align-items-center'>
                <img src="images/home/russia.png" style={{width: '20px', marginRight: '5px'}} alt="" />
                <h3 style={{marginTop: '5px', whiteSpace: 'nowrap'}}>Отечественный производитель</h3>
              </div>
            </div>
            <h1 className='preview__slide__title'>
              <span className='color-blue-dark title'>Ventus Fresh</span>
              <br/>
              <span>
                Инновационные решения<br/>
                в области вентиляции
              </span>
            </h1>
          </div>
          <ul className='preview__list'>
            <li className="d-flex">
              <div style={{minWidth: '16px', margin: '-2px 3px 0 0'}}>
                <img width={'16px'} src="/images/shared/rhombus.svg" alt="" />
              </div>
              <p style={{fontWeight: 700}} className="d-inline">Доступные решения для проветривания помещений</p>
            </li>
            <li className="d-flex">
              <div style={{minWidth: '16px', margin: '-2px 3px 0 0'}}>
                <img width={'16px'} src="/images/shared/rhombus.svg" alt="" />
              </div>
              <p style={{fontWeight: 700}} className="d-inline">Замена более дорогим системам</p>
            </li>
            <li className="d-flex">
              <div style={{minWidth: '16px', margin: '-2px 3px 0 0'}}>
                <img width={'16px'} src="/images/shared/rhombus.svg" alt="" />
              </div>
              <p style={{fontWeight: 700}} className="d-inline">Гарантия качества</p>
            </li>
            <li className="d-flex">
              <div style={{minWidth: '16px', margin: '-2px 3px 0 0'}}>
                <img width={'16px'} src="/images/shared/rhombus.svg" alt="" />
              </div>
              <p style={{fontWeight: 700}} className="d-inline">Сертифицированная продукция</p>
            </li>
          </ul>
        </div>
        <div className='buttons-container'>
          <ShadowButton text='Для физ.лиц'></ShadowButton>
          <ShadowButton text='Для компаний'></ShadowButton>
        </div>
      </div>
    </Section>
  );
}

export default Preview;