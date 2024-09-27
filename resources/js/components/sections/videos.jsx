import Section from '@layout/section'
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'react-phone-input-2/lib/style.css'
import 'swiper/css';
import 'swiper/css/navigation';


function Videos() {
  const titles = [
    "Почему люди выбирают Ventus OK 400?",
    "Как работает Ventus OK 400?",
    "О клапане Ventus OK 400",
    "Установка приточного клапана VENTUS OK 400 в домашних условиях"
  ]
  const [activeTitle, setActiveTitle] = useState(titles[0])


  function onSwipe(e){
    const index = e.activeIndex
    setActiveTitle(titles[index])
  }

  return (
    <Section id="videos" sectionClassName="videos">
      <h2>Наши видео</h2>
      <h5 className='text-center mt-5' style={{height: '60px'}}>{activeTitle}</h5>
      <Swiper
        modules={[Navigation]}
        slidesPerView={1}
        navigation
        onSlideChange={onSwipe}
      >
        <SwiperSlide>
          <div className='d-flex flex-column align-items-center gap-2 justify-content-center text-center'>
            <div style={{'--delay': '0s', width: 'min(70%, 720px)', aspectRatio: '16/9'}}>
            <iframe width="100%" height="100%" loading='lazy' title='Почему люди выбирают Ventus OK 400?' src="https://rutube.ru/play/embed/82548ab02ebb00cb314dcb11d514088d/" allow="clipboard-write; autoplay" allowFullScreen></iframe>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className='d-flex flex-column align-items-center gap-2 justify-content-center text-center'>
            <div style={{'--delay': '0s', width: 'min(70%, 720px)', aspectRatio: '16/9'}}>
              <iframe width="100%" height="100%" loading='lazy' title='Как работает Ventus OK 400?' src="https://rutube.ru/play/embed/b54f0b7ab3a60a0b59db7990e11285ef/" allow="clipboard-write; autoplay" allowFullScreen></iframe>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className='d-flex flex-column align-items-center gap-2 justify-content-center text-center'>
            <div style={{'--delay': '0s', width: 'min(70%, 720px)', aspectRatio: '16/9'}}>
              <iframe width="100%" height="100%" loading='lazy' title='О клапане Ventus OK 400' src="https://rutube.ru/play/embed/dc0d017e8c2a18f2d9e6330ee8df3edb/" allow="clipboard-write; autoplay" allowFullScreen></iframe>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className='d-flex flex-column align-items-center gap-2 justify-content-center text-center'>
            <div style={{'--delay': '0s', width: 'min(70%, 720px)', aspectRatio: '16/9'}}>
              <iframe width="100%" height="100%" loading='lazy' title='Установка приточного клапана VENTUS OK 400 в домашних условиях' src="https://rutube.ru/play/embed/81814fec2002f5217bf6564508130ef7/" allow="clipboard-write; autoplay" allowFullScreen></iframe>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </Section>
  );
}

export default Videos;