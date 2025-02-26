import Header from '@layout/header'
import Section from '@layout/section'
import ReactDOM from 'react-dom/client';

import Footer from '@layout/footer';
import CForm from '@components/form';

function About(){
  return (
    <>
      <Header></Header>
      <main>
        <Section id="about" sectionClassName="about">
          <div className='d-flex flex-wrap gap-3'>
            <div className='d-flex flex-column gap-3'>
              <div className='ticket' style={{maxWidth: '500px'}}>
                <p>Компания «Вентус-Фреш» – <span className='text-decoration-underline'>российский производитель</span> клапанов приточной вентиляции.
                Цель компании – предоставить потребителям доступное и качественное решение для вентиляции помещений.</p>
              </div>
              <div className='ticket' style={{maxWidth: '500px'}}>
                <p>«Вентус-Фреш» специализируется на <span className='text-decoration-underline'>B2B</span> продажах. 
                Мы предлагаем комфортные условия сотрудничества для компаний-поставщиков, производителей светопрозрачных конструкций и застройщиков.</p>
              </div>
            </div>
            <div className='d-flex flex-column flex-grow-1 align-items-center justify-content-center ticket'>
              <h3>Почему Ventus-Fresh?</h3>
              <ul className='about__list'>
                <li className="d-flex ms-3">
                  <div style={{minWidth: '12px', margin: '-2px 3px 0 0'}}>
                    <img width={'12px'} src="/images/shared/rhombus.svg" alt="" />
                  </div>
                  <p style={{fontWeight: 700}} className="d-inline">Вся продукция сертифицирована</p>
                </li>
                <li className="d-flex ms-3">
                  <div style={{minWidth: '12px', margin: '-2px 3px 0 0'}}>
                    <img width={'12px'} src="/images/shared/rhombus.svg" alt="" />
                  </div>
                  <p style={{fontWeight: 700}} className="d-inline">Оптовые цены</p>
                </li>
                <li className="d-flex ms-3">
                  <div style={{minWidth: '12px', margin: '-2px 3px 0 0'}}>
                    <img width={'12px'} src="/images/shared/rhombus.svg" alt="" />
                  </div>
                  <p style={{fontWeight: 700}} className="d-inline">Индивидуальный подход к каждому клиенту</p>
                </li>
                <li className="d-flex ms-3">
                  <div style={{minWidth: '12px', margin: '-2px 3px 0 0'}}>
                    <img width={'12px'} src="/images/shared/rhombus.svg" alt="" />
                  </div>
                  <p style={{fontWeight: 700}} className="d-inline">Гарантия качества</p>
                </li>
              </ul>
            </div>
            <div className='mt-5'>
              <h2>Узнайте больше!</h2>
              <div className='w-100 section-content flex-row-reverse align-items-start gap-3'>
                <div className='d-flex flex-column justify-content-center align-items-start form-image gap-3' style={{flex: '1 1 0'}}>
                  <p className='text-center ticket' style={{maxWidth: 'min(100%, 35rem)'}}>Если вам необходима консультация, вы хотите приобрести продукцию "Ventus Fresh" или обратиться к представителям 
                  компании с предложением - заполните форму, и мы свяжемся с вами!</p>
                  <img className='ticket' loading="lazy" style={{maxWidth: 'min(100%, 35rem)'}} src="/images/home/20943659.webp" alt="" />
                </div>
                <CForm className='ticket'></CForm>
              </div>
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