import './index.scss'
import { Fragment } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Parser } from 'html-to-react';

function Component({id, title, text, created_at, images, categories}){

  const htmlParser = new Parser()

  function formatDate(){
    const date = new Date(created_at)
    return {
      day: date.toLocaleDateString('ru-ru', {
        day: '2-digit'
      }),
      month: date.toLocaleDateString('ru-ru', {
        month: 'long'
      })
    }
  }

  return(
    <div className='news'>
      <a className='link link_light w-100 mb-3' href={`/blog`}>← К списку новостей</a>
      <div className='news__image-wrapper'>
        <div className='news__date'>
          <p className='news__date__day'>{formatDate().day}</p>
          <p className='news__date__month'>{formatDate().month}</p>
        </div>
        <Swiper
          className='w-100 h-100'
          slidesPerView={1}
          modules={[Navigation, Pagination]}
          navigation
          pagination={{
            dynamicBullets: true,
          }}
        >
          {images.map((el, i) => (
            <SwiperSlide key={i} className='w-100 h-100'><img src={'/storage/'+el} alt={`Изображиние ${i}`} /></SwiperSlide>  
          ))}
        </Swiper>
      </div>
      <div className='news__body'>
        <div className='news__body__header'>
          <h3 className='news__title'>{title}</h3>
          <div className='news__categories'>
            {categories.map((el, i)=>(
             <Fragment key={i}>
                <a key={i} className='news__categories__link' href={`/blog?category=${el.name}`}>
                  {el.name}
                </a>
                <span style={{margin: '0 .4rem'}}>{i<categories.length-1 && '/'}</span>
             </Fragment>
            ))}
          </div>
        </div>
        <div className='news__text'>{htmlParser.parse(text)}</div>
      </div>
    </div>
  )
}

export default Component
