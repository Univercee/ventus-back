import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import InfoLink from '@components/lib/info-link'
import './index.scss'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { useEffect, useState } from 'react';
import { MeshPhysicalMaterial } from 'three';

const isMobile = window.innerWidth < 768

const INFO = [
  {
    text: "«открыто максимум»",
    src: "/images/preview/_max.png"
  },
  {
    text: "«открыто вниз»",
    src: "/images/preview/_down.png"
  },
  {
    text: "«открыто вверх»",
    src: "/images/preview/_up.png"
  },
  {
    text: "«закрыто»",
    src: "/images/preview/_close.png"
  }
]

const SILDES_DETAILS = ['', 'Inner', 'Controller', 'Filter', 'Outer']

const material = new MeshPhysicalMaterial({
  metalness: .99,
  roughness: .1,
  envMapIntensity: .1,
  transparent: true,
  opacity: .1,
})


function Component({progress, gltf}){
  const [activeInfoImage, setActiveInfoImage] = useState(-1)
  const [swiper, setSwiper] = useState(null);

  useEffect(()=>{
    if(progress <=0.3){
      if(swiper) slideTo(0)
      else {
        deselectDetail('not_existing_detail_name')
      }
    }
    
  }, [progress])

  function selectDetail(name){
    gltf.scene.traverse(child => {
      if(!child.name.includes(name) && child.isMesh) child.material = material
    })
  }

  function deselectDetail(name){
    gltf.scene.traverse(child => {
      if(!child.name.includes(name) && child.isMesh) child.material = child.userData.originalMaterial
    })
  }

  function onSlideChange(e){
    console.log(e);
    
    const slideIndex = e.activeIndex
    const prevIndex = e.previousIndex
    if(prevIndex >= 0) deselectDetail(SILDES_DETAILS[prevIndex])
    selectDetail(SILDES_DETAILS[slideIndex])
  }

  function slideTo(index){
    if(swiper) swiper.slideTo(index)
  };

  return (
    <div className='slide1' style={{'--progress': progress}}>
      {!isMobile && <div className='slide1__grid'>
        <div className='slide1__grid__item' onMouseEnter={()=>{selectDetail('Inner')}} onMouseLeave={()=>{deselectDetail('Inner')}}>
          <h5>Внутренняя решетка</h5>
          <p>Служит для направления воздушного потока в помещении. Позволяет избежать попадания посторонних предметов и равномерно распределить свежий воздух.</p>
        </div>
        <div className='slide1__grid__item' onMouseEnter={()=>{selectDetail('Controller')}} onMouseLeave={()=>{deselectDetail('Controller')}}>
          <h5>Регулятор подачи воздуха</h5>
          <p>Имеет четыре режимами работы —&nbsp;
            {INFO.map((el, i) => (
              <InfoLink
                key={i}
                id={i}
                text={el.text}
                imageSrc={el.src}
                isActive={activeInfoImage==i}
                setIsActive={setActiveInfoImage}
                isLast={i == INFO.length-1}
              ></InfoLink>
            ))}
          </p>
        </div>
        <div className='slide1__grid__item' onMouseEnter={()=>{selectDetail('Filter')}} onMouseLeave={()=>{deselectDetail('Filter')}}>
          <h5>Фильтр из пенополиуретана</h5>
          <p>Очищает поступающий воздух от мелких загрязнений, таких как пыль, грязь и пыльца. Обеспечивает высокую степень фильтрации, что особенно важно для людей, страдающих аллергиями.</p>
        </div>
        <div className='slide1__grid__item' onMouseEnter={()=>{selectDetail('Outer')}} onMouseLeave={()=>{deselectDetail('Outer')}}>
          <h5>Наружный козырек</h5>
          <p>Разбивает и отражает звуковые волны, уменьшая шум от улицы, а также оберегает от попадания дождя, снега и насекомых в помещение. </p>
        </div>
      </div>}

      {isMobile && <Swiper
          className='slide1__swiper'
          onSwiper={setSwiper}
          onSlideChange={onSlideChange}
          slidesPerView={1}
          spaceBetween={30}
          modules={[Pagination]}
          pagination={{
            dynamicBullets: true,
          }}
        >
          <SwiperSlide className=' slide1__swiper__slide'>
            <div className='' style={{'--color': '#bbb'}}>
              <div className='slide1__grid__item'>
                <h5>Ventus OK 400</h5>
                <p>Обеспечивает воздухообмен в квартире до 40м.куб/ч и защиту от уличного шума до 40дБа. Простая конструкция обеспечивает простоту монтажа и обслуживания</p>
              </div>
            </div>
          </SwiperSlide> 
          <SwiperSlide className=' slide1__swiper__slide'>
            <div className='' style={{'--color': '#bbb'}}>
              <div className='slide1__grid__item'>
                <h5>Внутренняя решетка</h5>
                <p>Служит для направления воздушного потока в помещении. Позволяет избежать попадания посторонних предметов и равномерно распределить свежий воздух.</p>
              </div>
            </div>
          </SwiperSlide>  
          <SwiperSlide className=' slide1__swiper__slide'>
            <div className='' style={{'--color': '#bbb'}}>
              <div className='slide1__grid__item'>
                <h5>Регулятор подачи воздуха</h5>
                <p>Имеет четыре режимами работы —&nbsp;
                  {INFO.map((el, i) => (
                    <InfoLink
                      key={i}
                      id={i}
                      text={el.text}
                      imageSrc={el.src}
                      isActive={activeInfoImage==i}
                      setIsActive={setActiveInfoImage}
                    ></InfoLink>
                  ))}
                </p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className=' slide1__swiper__slide'>
            <div className='' style={{'--color': '#bbb'}}>
              <div className='slide1__grid__item'>
                <h5>Фильтр из пенополиуретана</h5>
                <p>Очищает поступающий воздух от мелких загрязнений, таких как пыль, грязь и пыльца. Обеспечивает высокую степень фильтрации, что особенно важно для людей, страдающих аллергиями.</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className=' slide1__swiper__slide'>
            <div className='' style={{'--color': '#bbb'}}>
              <div className='slide1__grid__item'>
                <h5>Наружный козырек</h5>
                <p>Разбивает и отражает звуковые волны, уменьшая шум от улицы, а также оберегает от попадания дождя, снега и насекомых в помещение. </p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>}
    </div>
  )
}

export default Component