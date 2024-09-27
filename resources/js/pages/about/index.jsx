import Header from '@layout/header'
import Footer from '@layout/footer'
import Section from '@layout/section'
import links from '@data/links.json'
import './index.scss'
import SEO from '@layout/SEO'

function About(){
  return (
    <>
      <SEO
        title={"VENTUS OK 400 - О компании"}
        description={"Компания Ventus Fresh основана в 2023 году. Контактный телефон +7 (495) 363-77-76. Электронная почта info@ventus-fresh.ru"}
        type={"website"}
        canonical={"https://ventus-fresh.ru/about"}
      >
      </SEO>
      <Header></Header>
      <main style={{paddingTop: '7rem'}}>
        <Section id="about" sectionClassName="about">
          <div
            className='about__socials'
            style={{
              '--delay': '0s'
            }}
          >
            {Object.entries(links).map((el,i)=>(
              <a key={i} href={el[1].link}><img style={{height: '2.5rem'}} src={el[1].image} alt="" /></a>
            ))}
          </div>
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
                    <img className='w-100' src="/images/image_380.png" alt="" />
                  </div>
                  <div className='d-flex flex-column gap-3'>
                    <p>
                      Компания <span className='accented'>«ВЕНТУС - ФРЕШ»</span> основана в 2023 году. Мы создали для Вас уникальный приточный вентиляционный клапан, который является альтернативой более дорогих систем вентиляции.
                    </p>
                    <p>
                      Наше производство и склады размещены в Москве. Клапан <span className='accented'>«Ventus OK-400»</span> выпускается на оборудовании <i>«HAITIAN MARS»</i> и <i>«PIOVAN»</i> с использованием качественного сырья. Мы обеспечиваем бесперебойные поставки на дилерские склады и объекты заказчиков.
                    </p>
                    <p>
                      На приточный вентиляционный клапан <span className='accented'>«Ventus OK-400»</span> получен сертификат <a target='_blank' href="/files/Sertifikat.pdf" className='news__link'>РОСС RU.32623.OC10.05074</a> на основании протокола испытаний <a target='_blank' href="/files/Protokol ispytanij.pdf" className='news__link'>N°ИЛ10-32568</a>. Протоколом подтверждается эффективность воздухопроницаемости и шумопоглощении.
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
                    <p className='accented fs-5'>Горкунов Сергей Сергеевич,</p>
                    <p className='accented fs-5'>Директор по развитию</p>
                    <div className='mt-3'>
                      <img style={{width: '8rem'}} src="/images/logo-dark.webp" alt="logo" />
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
              <img className='w-100' style={{filter: 'drop-shadow(3px 3px 2px #293241)'}} src="/images/image-CRFP7A2AW-transformed.webp" alt="" />
            </div>
          </div>
        </Section>
      </main>
      <Footer></Footer>
    </>
  )
}

export default About