import Header from '@layout/header'
import Footer from '@layout/footer'
import Section from '@layout/section'
import './index.scss'
import ReactDOM from 'react-dom/client';
import SetTitle from '@components/lib/setTitle'

function About(){
  return (
    <>
      <SetTitle title={"О компании | VENTUS OK 400"}></SetTitle>
      <Header></Header>
      <main>
        <Section id="about" sectionClassName="about">
          <div className='d-flex flex-column position-relative bg-white shadow'
            style={{
              borderRadius: '.75rem',
              zIndex: 2
            }}
          >
            <div className='d-flex'>
              <div className='about__content'>
                <div className='p-5 pb-0'>
                  <div className='about__image_mobile w-100 mb-4'>
                    <img className='w-100' src="/images/image_380.png" alt="Оконный приточный клапан Ventus OK 400" itemProp="contentUrl"/>
                  </div>
                  <div className='d-flex flex-column gap-3'>
                    <p>
                      Компания «ВЕНТУС - ФРЕШ» основана в 2023 году. Мы создали для Вас уникальный приточный вентиляционный клапан, который является альтернативой более дорогих систем вентиляции.
                    </p>
                    <p>
                      Наше производство и склады размещены в Москве. Клапан «Ventus OK 400» выпускается на оборудовании «HAITIAN MARS» и «PIOVAN» с использованием качественного сырья. Мы обеспечиваем бесперебойные поставки на дилерские склады и объекты заказчиков.
                    </p>
                    <p>
                      На приточный вентиляционный клапан «Ventus OK 400» получен сертификат <a target='_blank' href="/files/Sertifikat.pdf" className='link link_light'>РОСС RU.32623.OC10.05074</a> на основании протокола испытаний <a target='_blank' href="/files/Protokol ispytanij.pdf" className='link link_light'>N°ИЛ10-32568</a>. Протоколом подтверждается эффективность воздухопроницаемости и шумопоглощении.
                    </p>
                    <p>
                      Цель нашей компании - обеспечить каждый дом свежим воздухом и сохранить здоровье наших клиентов.
                    </p>
                    <p>
                      В соответствии с собственной технологией мы создали и доработали инновационный продукт, миссия которого наполнить каждый дом свежестью и движением.
                    </p>
                    <p>
                      Мы качественно подошли к разработке нашего продукта и от года в год будем стремиться улучшать его. Наша цель - стать успешной, лидирующей компанией в сфере оконного вентиляционного оборудования и с помощью государственной поддержки и совместных усилий команды обеспечить рынок новым, необходимым для Вашего дома продуктом.
                    </p>
                    <p>
                      Нашими партнерами являются крупные строительные компании, которые разделяют наше мировоззрение и готовы делать жизнь клиентов лучше.
                    </p>
                    <p>
                      Мы помогаем Вам дышать легко!
                    </p>
                  </div>
                </div>
                <div className='d-flex align-items-center p-5 justify-content-between about__signature'>
                  <div className='d-flex flex-column'>
                    <p className='accented fs-6'>Горкунов Сергей Сергеевич,</p>
                    <p className='accented fs-6'>Директор по развитию</p>
                    <div className='mt-3'>
                      <img style={{width: '8rem'}} src="/images/logo-dark.webp" alt="Логотип Ventus Fresh" />
                    </div>
                  </div>
                  <div className='align-self-start'>
                    <img className='align-self-end' style={{width: '7rem'}} src="/images/image_370.webp" alt="" />
                  </div>
                </div>
              </div>
              <div className='w-25 d-flex flex-column justify-content-end desktop'>
                
              </div>
            </div>
            <div className='about__image' style={{bottom: 0, right: 0}}>
              <img className='w-100' style={{filter: 'drop-shadow(3px 3px 2px #293241)'}} src="/images/image-CRFP7A2AW-transformed.webp" alt="Горкунов Сергей" />
            </div>
          </div>
        </Section>
      </main>
      <Footer></Footer>
    </>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <About></About>
);

export default About