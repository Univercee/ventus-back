import Section from '@layout/section'
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

function About() {

  return (
    <Section id="home-about" sectionClassName="home-about pt-0">
      <div className='section-content gap-4'>
        <div className='home-about__description'>
          <div className='d-flex flex-column'>
            <div>
              <DotLottieReact
                src="https://lottie.host/c447c13c-3293-47c1-91e8-8323144f8150/5jecR12Qe1.lottie"
                autoplay
                loop
              />
            </div>
            <div style={{height: 'max-content'}}>
              <p className='bordered' >
                Согласно СП 60.13330.2020 вентиляцию жилых помещений следует проектировать с использованием бризеров или <b>вентиляционных клапанов</b>.
              </p>
              <p className='bordered' >
                Вентиляционные клапаны "Ventus Fresh" <b>просты в установке</b> и <b>соответствуют ГОСТу</b>.
              </p>
            </div>
          </div>
          <a href="#"><div className='my-button'>Смотреть продукцию</div></a>
        </div>
        <div className='striped align-self-end' style={{height: 'max-content'}}>
          <h3 className='mb-2'>Изменение №3 к СП 60.13330.2020 «Отопление, вентиляция и кондиционирование воздуха» (п. 7.1.7)</h3>
          <p style={{color: '#3572EF', fontSize: '2rem', fontWeight: '600'}}>«</p>
          <div style={{padding: '0 .5rem', textAlign: 'justify'}}>
            <p className='mb-2'>&nbsp;&nbsp;&nbsp;&nbsp;Системы вентиляции, обслуживающие одно или несколько помещений на одном
              или нескольких этажах жилых зданий следует проектировать:</p>
            <ul>
              <li className='d-flex mb-1'>
                <div style={{minWidth: '12px', marginRight: '3px'}}>
                  <img width={'12px'} src="/images/shared/rhombus.svg" alt="" />
                </div>
                <p>
                  с использованием механического побуждения для удаления воздуха и
                  поступлением приточного воздуха через открываемые конструкции <b>(клапаны)&nbsp;</b>
                  в ограждающих конструкциях или окнах, или индивидуальные покомнатные установки (бризеры);
                </p>
              </li>
              <li className='d-flex mb-1'>
                <div style={{minWidth: '12px', marginRight: '3px'}}>
                  <img width={'12px'} src="/images/shared/rhombus.svg" alt="" />
                </div>
                <p>
                  с естественным притоком и удалением воздуха; поступление наружного
                  воздуха в помещения следует предусматривать через приточные устройства в наружных стенах или окнах.
                </p>
              </li>
            </ul>
          </div>
          <p style={{color: '#3572EF', fontSize: '2rem', fontWeight: '600', textAlign: 'end'}}>»</p>
          <div className='d-flex flex-column gap-2 mt-3'>
            <div className='d-flex gap-1'>
              <div style={{minWidth: '24px'}}>
                <img style={{width: '24px'}} src="images/shared/pdf_3997593.png" alt="pdf" />
              </div>
              <a className='link' href="https://www.minstroyrf.ru/docs/120025/">СП 60.13330.2020</a>
            </div>
            <div className='d-flex gap-1'>
              <div style={{minWidth: '24px'}}>
                <img style={{width: '24px'}} src="images/shared/pdf_3997593.png" alt="pdf" />
              </div>
              <a className='link' href="https://www.minstroyrf.ru/docs/374271/">Изменение № 3 к СП 60.13330.2020</a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default About;