import Header from '@layout/header';
import Section from '@layout/section';
import ReactDOM from 'react-dom/client';
import Footer from '@layout/footer';
import Form from '@pages/home/sections/form';
import { useEffect } from 'react';
import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

function About(){
  useEffect(()=>{
    // onscroll()
    // window.addEventListener('scroll', onscroll)
    // return(()=>{
    //   window.removeEventListener('scroll', onscroll)
    // })
  }, [])

  function onscroll(){
    const dots = document.getElementsByClassName('dot')
    let index = 0
    Array.from(dots).forEach((el, i)=>{
      let rect = el.getBoundingClientRect()
      console.log(el);
    })
  }
  

  return (
    <>
      <Header></Header>
      <main>
        <Section id="about" sectionClassName="about">
          <div className='w-100 p-3 about__header-bg'>
            <div className='container-md'>
              <div className='about__header'>
                <h1>Ventus Fresh</h1>
                <div className='about__leaves'>
                  <DotLottieReact
                    src="https://lottie.host/e3ad377f-2518-4beb-98f3-39ef1cb42249/Uii981KXqe.lottie"
                    autoplay
                  />
                </div>
                <p style={{color: '#293241', fontFamily: 'Uncage', zIndex: 2}}>
                  Инновационные решения<br/>
                  в области вентиляции
                </p>
              </div>
            </div>
          </div>
          <div className='container-md'>
            <div className='section-content mb-5 gap-3'>
              <div className='about__list-container'>
                <ul className='about__list'>
                  <li className="d-flex">
                    <div style={{minWidth: '12px', margin: '-2px 3px 0 0'}}>
                      <img width={'12px'} src="/images/shared/rhombus.svg" alt="" />
                    </div>
                    <p style={{fontWeight: 700}} className="d-inline">Вся продукция сертифицирована</p>
                  </li>
                  <li className="d-flex">
                    <div style={{minWidth: '12px', margin: '-2px 3px 0 0'}}>
                      <img width={'12px'} src="/images/shared/rhombus.svg" alt="" />
                    </div>
                    <p style={{fontWeight: 700}} className="d-inline">Оптовые цены</p>
                  </li>
                  <li className="d-flex">
                    <div style={{minWidth: '12px', margin: '-2px 3px 0 0'}}>
                      <img width={'12px'} src="/images/shared/rhombus.svg" alt="" />
                    </div>
                    <p style={{fontWeight: 700}} className="d-inline">Индивидуальный подход к каждому клиенту</p>
                  </li>
                  <li className="d-flex">
                    <div style={{minWidth: '12px', margin: '-2px 3px 0 0'}}>
                      <img width={'12px'} src="/images/shared/rhombus.svg" alt="" />
                    </div>
                    <p style={{fontWeight: 700}} className="d-inline">Гарантия качества</p>
                  </li>
                </ul>
              </div>
              <div className='about__text'>
                <p className='bordered'>Компания «Вентус-Фреш» – <span className='text-decoration-underline'>российский производитель</span> клапанов приточной вентиляции. Цель компании – предоставить потребителям доступное и качественное решение для вентиляции помещений.</p>
                <p className='bordered'>«Вентус-Фреш» специализируется на <span className='text-decoration-underline'>B2B</span> продажах. Мы предлагаем комфортные условия сотрудничества для компаний-поставщиков, производителей светопрозрачных конструкций и застройщиков.</p>
              </div>
            </div>
            <div className='d-flex flex-column align-items-center justify-content-center gap-5'>
              <div style={{position: 'relative', width: '100%'}}>
                <div className='dot dot_large'></div>
                <div style={{position: 'absolute', width: 'calc(50% - 35px)', top: '-50%', textAlign: 'end'}}>
                  <h3>2023</h3>
                  <p style={{maxWidth: '350px', float: 'right'}}>Разработка и наладка производства фрезеровочного вентиляционного клапана Ventus OK 400</p>
                </div>
                <div style={{position: 'absolute', overflow: 'hidden', width: 'calc(50% - 35px)', left: 'calc(50% + 35px)', top: '-50%'}}>
                  <div style={{width: '50vw', maxWidth: '350px', float: 'left', marginLeft: '-20px'}}>
                    <DotLottieReact
                      src="https://lottie.host/98ec022f-c1c0-4869-8270-84dd35f6e58e/eEynGRpcxT.lottie"
                      loop
                      autoplay
                    />
                  </div>
                </div>
              </div>
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
              <div style={{position: 'relative', width: '100%'}}>
                <div className='dot dot_large'></div>
                <div style={{position: 'absolute', width: 'calc(50% - 35px)', left: 'calc(50% + 35px)', top: '-50%'}}>
                  <h3>2024</h3>
                  <p style={{maxWidth: '350px', float: 'left'}}>Закрыто более 80 сделок и реализовано более 100.000 единиц продукции. Начали внедрение щелевого вентиляционного клапана</p>
                </div>
                <div style={{position: 'absolute', overflow: 'hidden', width: 'calc(50% - 35px)', top: '-50%'}}>
                  <div style={{width: '50vw', maxWidth: '350px', float: 'right', marginRight: '-20px'}}>
                    <DotLottieReact
                      src="https://lottie.host/b44a22b9-e7bf-4c71-939c-3edd2d851792/6iHea4QFUh.lottie"
                      loop
                      autoplay
                    />
                  </div>
                </div>
              </div>
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
              <div style={{position: 'relative', width: '100%'}}>
                <div className='dot dot_large'></div>
                <div style={{width: '100%', textAlign: 'center', marginTop: '1rem', display: 'flex', alignItems: 'center', flexDirection: 'column'}}>
                  <h3>2025</h3>
                  <div style={{marginLeft: '-25px'}}>
                    <DotLottieReact
                      src="https://lottie.host/6aeb2fac-2963-438c-9a93-66a5cc46c307/jGVd78TWG6.lottie"
                      loop
                      autoplay
                    />
                  </div>
                  <p style={{maxWidth: '400px'}}>Мы готовы начать сотрудничать! <br/> Оставьте заявку, и наш специалист свяжется с вами</p>
                </div>
              </div>
            </div>  
            <Form showHeader={false} style={{padding: 0}}></Form>  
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