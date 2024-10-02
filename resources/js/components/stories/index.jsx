import Section from '@layout/section';
import { Swiper, SwiperSlide } from 'swiper/react';
import stories from '@data/stories.json'
import 'react-phone-input-2/lib/style.css'
import 'swiper/css';
import 'swiper/css/navigation';
import './index.scss'


function Component(){
  return(
    <Section id="stories" sectionClassName="stories">
      <div style={{width: '100%'}}>
        <Swiper
          className='stories__swiper'
          spaceBetween={'20px'}
          slidesPerView={7}
        >
          {stories.map((el, i)=>(
            <SwiperSlide>
              <div className='stories__swiper__outer'>
                <div className='stories__swiper__inner'>
                  <img src={el.image} alt="" />
                  <p>{el.title}</p>
                </div>
              </div>
            </SwiperSlide>  
          ))}
        </Swiper>
      </div>
    </Section>
  )
}

export default Component