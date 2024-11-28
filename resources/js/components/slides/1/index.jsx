import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './index.scss'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

const isMobile = window.innerWidth < 768

function Component({progress}){
  return (
    <div className='slide1' style={{'--progress': progress}}>
      {!isMobile && <div className='slide1__grid corner-borders' style={{'--color': '#bbb'}}>
        <div className='slide1__grid__item'>
          <h5>Внутренняя решетка <img src="images/preview/info.svg" className='slide1__info' alt="info" /></h5>
          <p>Служит для направления воздушного потока в помещении. Позволяет избежать попадания посторонних предметов и равномерно распределить свежий воздух.</p>
        </div>
        <div className='slide1__grid__item'>
          <h5>Регулятор подачи воздуха <img src="images/preview/info.svg" className='slide1__info' alt="info" /></h5>
          <p>Имеет четыре режимами работы — «открыто максимум», «открыто вниз», «открыто вверх» и «закрыто».</p>
        </div>
        <div className='slide1__grid__item'>
          <h5>Фильтр из пенополиуретана <img src="images/preview/info.svg" className='slide1__info' alt="info" /></h5>
          <p>Очищает поступающий воздух от мелких загрязнений, таких как пыль, грязь и пыльца. Обеспечивает высокую степень фильтрации, что особенно важно для людей, страдающих аллергиями.</p>
        </div>
        <div className='slide1__grid__item'>
          <h5>Наружная решетка <img src="images/preview/info.svg" className='slide1__info' alt="info" /></h5>
          <p>Разбивает и отражает звуковые волны, уменьшая шум от улицы, а также оберегает от попадания дождя, снега и насекомых в помещение. </p>
        </div>
      </div>}

      {isMobile && <Swiper
          
          slidesPerView={1}
          modules={[Pagination]}
          pagination={{
            dynamicBullets: true,
          }}
        >
          <SwiperSlide className=' slide1__swiper__slide'>
            <div className='corner-borders' style={{'--color': '#bbb'}}>
              <div className='slide1__grid__item'>
                <h5>Внутренняя решетка <img src="images/preview/info.svg" className='slide1__info' alt="info" /></h5>
                <p>Служит для направления воздушного потока в помещении. Позволяет избежать попадания посторонних предметов и равномерно распределить свежий воздух.</p>
              </div>
            </div>
          </SwiperSlide>  
          <SwiperSlide className=' slide1__swiper__slide'>
            <div className='corner-borders' style={{'--color': '#bbb'}}>
              <div className='slide1__grid__item'>
                <h5>Регулятор подачи воздуха <img src="images/preview/info.svg" className='slide1__info' alt="info" /></h5>
                <p>Имеет четыре режимами работы — «открыто максимум», «открыто вниз», «открыто вверх» и «закрыто».</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className=' slide1__swiper__slide'>
            <div className='corner-borders' style={{'--color': '#bbb'}}>
              <div className='slide1__grid__item'>
                <h5>Фильтр из пенополиуретана <img src="images/preview/info.svg" className='slide1__info' alt="info" /></h5>
                <p>Очищает поступающий воздух от мелких загрязнений, таких как пыль, грязь и пыльца. Обеспечивает высокую степень фильтрации, что особенно важно для людей, страдающих аллергиями.</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className=' slide1__swiper__slide'>
            <div className='corner-borders' style={{'--color': '#bbb'}}>
              <div className='slide1__grid__item'>
                <h5>Наружная решетка <img src="images/preview/info.svg" className='slide1__info' alt="info" /></h5>
                <p>Разбивает и отражает звуковые волны, уменьшая шум от улицы, а также оберегает от попадания дождя, снега и насекомых в помещение. </p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>}
    </div>
  )
}

export default Component