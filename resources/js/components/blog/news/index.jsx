import './index.scss'
import { Fragment } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';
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
      <Link className='news__link' to={`/blog`}>← К списку новостей</Link>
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
            <SwiperSlide key={i} className='w-100 h-100'><img src={import.meta.env.VITE_APP_URL+'/storage/'+el} alt={`Изображиние ${i}`} /></SwiperSlide>  
          ))}
        </Swiper>
      </div>
      <div className='news__body'>
        <div className='news__body__header'>
          <h5 className='news__title'>{title}</h5>
          <div className='news__categories'>
            {categories.map((el, i)=>(
             <Fragment key={i}>
                <Link key={i} className='news__categories__link' to={{pathname: '/blog', search: `?category=${el.name}`}}>
                  {el.name}
                </Link>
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
