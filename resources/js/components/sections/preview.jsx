import Section from '@layout/section';
import Model from '@components/lib/3d'
import { useEffect, useState } from 'react';

function Preview({gltf}) {
  const [showTitle, setShowTitle] = useState(false)

  useEffect(()=>{
    setTimeout(()=>{
      setShowTitle(true)
    }, 2000)
  }, [])

  return (
      <Section id="preview" sectionClassName="preview">
        {showTitle && <div className='preview__title-wrapper appear' style={{'--delay': '0s'}}>
          <h1 className='preview__title corner-borders'>
            Вентиляционный<br /> 
            клапан<br />
            <span className='color-blue-dark'>Ventus OK 400</span>
          </h1>
        </div>}
        <Model gltf={gltf}></Model>
        {/* <div className='preview__image-wrapper'>
          <div className='d-flex gap-5'>
            <div className='preview__description preview__description_1'>
              <p>Регулятор воздуха - регулирует воздушные потоки в четыре режима: «открыто максимум», «открыто вниз», «открыто вверх», «закрыто»</p>
              <div className='road'></div>
            </div>
            <div className='preview__description preview__description_2'>
              <p>Внутренняя решетка - через нее поступает воздух в помещение</p>
              <div className='road'></div>
            </div>
          </div>
          <img className='preview__main-image' src='/images/product_3.webp' alt='Оконный клапан Ventus OK 400'></img>
          <div className='d-flex gap-5'>
            <div className='preview__description preview__description_3'>
              <div className='road'></div>
              <p>Фильтр из пенополиуретана - служит для фильтрации мелких загрязнений, таких как пыль и пыльца</p>
            </div>
            <div className='preview__description preview__description_4'>
              <div className='road'></div>
              <p>Наружный акустический козырек разбивает и отражает звуковую волну, защищает от воды и насекомых</p>
            </div>
          </div>
        </div> */}
      </Section>
  );
}

export default Preview;