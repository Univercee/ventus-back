import Section from '@layout/section';
import 'swiper/css';
import 'swiper/css/pagination';

function Preview() {
  return (
    <>
      <Section id="preview" sectionClassName="preview">
        <div className='preview__title-wrapper'>
          <h1 className='preview__title'>Оконный приточный вентиляционный клапан <br /><span className=''>Ventus OK 400</span></h1>
        </div>
        <div className='preview__image-wrapper'>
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
              <p>3G фильтр из пенополиуретана - служит для фильтрации воздуха от пыли, насекомых и более мелких загрязнений</p>
            </div>
            <div className='preview__description preview__description_4'>
              <div className='road'></div>
              <p>Наружный акустический козырек - нужен для того, чтобы дополнительно защищать клапан от воды и уличной пыли</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

export default Preview;