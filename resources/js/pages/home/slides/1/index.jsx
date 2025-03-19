import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import InfoLink from '@components/info-link'

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { useEffect, useState } from 'react';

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


function Component({progress, isMobile, gltf}){
  const [activeInfoImage, setActiveInfoImage] = useState(-1)
  const [swiper, setSwiper] = useState(null);

  useEffect(()=>{
    if(progress <=0.3 && swiper) slideTo(0)
  }, [progress])

  function slideTo(index){
    if(swiper) swiper.slideTo(index)
  };

  return (
    <div className='slide1' style={{'--progress': progress}}>
      {isMobile && INFO.map((el, i) => (
        <>
          {activeInfoImage==i && <div key={i} className='ticket info-link__content'>
            <img src={el.src} style={{zIndex: 90, width: '100%'}} className='ticket'/>
          </div>}
        </>
      ))}
      {!isMobile && <div className='slide1__grid'>
        <div className='slide1__grid__item'>
          <h5>Внутренняя решетка</h5>
          <p>Служит для направления воздушного потока в помещении. Позволяет избежать попадания посторонних предметов и равномерно распределить свежий воздух.</p>
        </div>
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
                isMobile={isMobile}
                setIsActive={setActiveInfoImage}
                isLast={i == INFO.length-1}
              ></InfoLink>
            ))}
          </p>
        </div>
        <div className='slide1__grid__item'>
          <h5>Фильтр из пенополиуретана</h5>
          <p>Очищает поступающий воздух от мелких загрязнений, таких как пыль, грязь и пыльца. Обеспечивает высокую степень фильтрации, что особенно важно для людей, страдающих аллергиями.</p>
        </div>
        <div className='slide1__grid__item'>
          <h5>Наружный козырек</h5>
          <p>Разбивает и отражает звуковые волны, уменьшая шум от улицы, а также оберегает от попадания дождя, снега и насекомых в помещение. </p>
        </div>
      </div>}

      {isMobile && <Swiper
          className='slide1__swiper'
          onSwiper={setSwiper}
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
            <div style={{position: 'absolute', right: '.5rem', bottom: '.5rem'}}>
              1/5
            </div>
          </SwiperSlide> 
          <SwiperSlide className=' slide1__swiper__slide'>
            <div className='' style={{'--color': '#bbb'}}>
              <div className='slide1__grid__item'>
                <h5>Внутренняя решетка</h5>
                <p>Служит для направления воздушного потока в помещении. Позволяет избежать попадания посторонних предметов и равномерно распределить свежий воздух.</p>
              </div>
            </div>
            <div style={{position: 'absolute', right: '.5rem', bottom: '.5rem'}}>
              2/5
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
            <div style={{position: 'absolute', right: '.5rem', bottom: '.5rem'}}>
              3/5
            </div>
          </SwiperSlide>
          <SwiperSlide className=' slide1__swiper__slide'>
            <div className='' style={{'--color': '#bbb'}}>
              <div className='slide1__grid__item'>
                <h5>Фильтр из пенополиуретана</h5>
                <p>Очищает поступающий воздух от мелких загрязнений, таких как пыль, грязь и пыльца. Обеспечивает высокую степень фильтрации, что особенно важно для людей, страдающих аллергиями.</p>
              </div>
            </div>
            <div style={{position: 'absolute', right: '.5rem', bottom: '.5rem'}}>
              4/5
            </div>
          </SwiperSlide>
          <SwiperSlide className=' slide1__swiper__slide'>
            <div className='' style={{'--color': '#bbb'}}>
              <div className='slide1__grid__item'>
                <h5>Наружный козырек</h5>
                <p>Разбивает и отражает звуковые волны, уменьшая шум от улицы, а также оберегает от попадания дождя, снега и насекомых в помещение. </p>
              </div>
            </div>
            <div style={{position: 'absolute', right: '.5rem', bottom: '.5rem'}}>
              5/5
            </div>
          </SwiperSlide>
        </Swiper>}
    </div>
  )
}

export default Component