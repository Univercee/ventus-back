import Section from '@layout/section'
import docs from '@data/docs.json'

const docName = 'Инструкция по установке.pdf'
const link = docs.find(el => el.name == docName).link

function Service() {
  return (
    <Section id="service" sectionClassName="service">
      <h2 id='fast-link-service'>Сервисный центр</h2>
      <div className='d-flex align-items-center section-content flex-row-reverse'>
        <div className='w-50 p-3 d-flex justify-content-center align-items-center' style={{aspectRatio: '1/1'}}>
          <img loading="lazy" className='w-100' src="/images/home/windows-doors-services-abstract-concept.webp" alt="" />
        </div>
        <div className='w-50 d-flex gap-4 justify-content-center flex-column'>
          <div className='d-flex gap-3 flex-column'>
            <div className='d-flex flex-column gap-3 my-card ticket shadow w-100' style={{'--delay': `0s`}}>
              <p>Мы заботимся о своих клиентах и предоставляем вам услуги нашей сервисной службы, которая быстро и качественно установит наш клапан на ваши окна</p>
              <div className='d-flex flex-column'>
                <div className='d-flex flex-column'>
                  <a className='link' href='https://remontokonmoscow.ru/' target='_blank' style={{textTransform: 'uppercase', width: 'max-content'}}>remontokonmoscow.ru</a>
                  <a className='link' href='tel:+74957891134' style={{textTransform: 'uppercase', width: 'max-content'}}>+7 (495) 789-11-34</a>
                </div>
                <a style={{width: 'max-content'}} href='https://remontokonmoscow.ru/' target='_blank'>
                  <img loading="lazy" className='mt-2' style={{width: '10rem'}} src="/images/partners/moskowsky_service.webp" alt="Московский оконный сервис" />
                </a>
              </div>
            </div>
            <div className='d-flex flex-column gap-3 my-card ticket shadow w-100' style={{'--delay': `.1s`}}>
              <p>Вы также можете ознакомиться с инструкцией и сделать все сами. Конструкция клапана позволяет установить его самостоятельно в течении 30-ти минут</p>
              <div className='d-flex gap-1 mt-1'>
                <img  style={{width: '25px', height: '27px'}} src="/images/shared/pdf_3997593.png" alt="pdf" />
                <a target="_blank" className='link align-self-end' href={link}>Инструкция по установке</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default Service;