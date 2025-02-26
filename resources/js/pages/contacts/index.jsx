import Header from '@layout/header'
import Section from '@layout/section'
import distributors from '@data/distributors.json'
import agents from '@data/agents.json'
import { useEffect, useRef, useState } from 'react'
import ReactDOM from 'react-dom/client';

import Footer from '@layout/footer';
import CForm from '@components/form';

function Page(){
  const ya_map = useRef()
  const [map_added, setMapAdded] = useState(false)
  const script = document.createElement("script")
  script.src = "https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3A3c0513e2e7b6e9537f04d949db29fd76257ad5dc3fccd14ab0bc55c07f350f4f&amp;width=500&amp;height=400&amp;lang=ru_RU&amp;scroll=true"
  script.async = true
  
  useEffect(()=>{
    if(map_added || !ya_map.current) return
    ya_map.current.appendChild(script)
    setMapAdded(true)
  }, [])

  return (
    <>
      <Header></Header>
      <main>
        <Section id="contacts" sectionClassName="contacts">
          <div className='contacts__ticket shadow section-content'>
            <div className='d-flex flex-column align-self-start gap-4 w-50 p-4'>
              <div className='d-flex flex-column'>
                <h4>Адрес</h4>
                <p>Москва, Большая Серпуховская улица, 25с1</p>
              </div>
              <div className='d-flex flex-column'>
                <h4>Контакты</h4>
                <a className='link' href='tel:+74953637776' style={{textTransform: 'uppercase', width: 'max-content'}}>+7 (495) 363-77-76</a>
                <a className='link' href='mailto:info@ventus-fresh.ru' style={{textTransform: 'uppercase', width: 'max-content'}}>info@ventus-fresh.ru</a>
              </div>
            </div>
            <div ref={ya_map} className='w-50 ya_map'></div>
          </div>
          <div className='section-content d-flex justify-content-center align-items-center'>
            <div style={{width: '95%'}}>
              <h4 className='mb-3 text-center'>Дистрибьюторы</h4>
              <div className='contacts__distributors section-content'>
                {distributors.map((el, i) => (
                  <div className='contacts__distributors__item ticket' key={i}>
                    <div>
                      <p style={{fontSize: '1.1rem', fontWeight: '500'}}>{el.area}</p>
                      <p>{el.name}</p>
                    </div>
                    <div className='d-flex justify-content-between'>
                      <a className='link' href={`tel:${el.phone}`} style={{textTransform: 'uppercase'}}>{el.phone_formatted}</a>
                      <a href={`/contacts/distributors/${el.id}`} className='link' style={{marginRight: '5%'}}>Подробнее →</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className='section-content d-flex justify-content-center align-items-center'>
            <div style={{width: '95%'}}>
              <h4 className='mb-3 text-center'>Торговые агенты</h4>
              <div className='contacts__distributors section-content'>
                {agents.map((el, i) => (
                  <div className='contacts__distributors__item ticket' key={i}>
                    <div>
                      <p>{el.name}</p>
                    </div>
                    <div className='d-flex justify-content-between'>
                      <a className='link' href={`tel:${el.phone}`} style={{textTransform: 'uppercase'}}>{el.phone_formatted}</a>
                      <a href={`/contacts/agents/${el.id}`} className='link' style={{marginRight: '5%'}}>Подробнее →</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className='mt-4'>
            <h2>Свяжитесь с нами!</h2>
            <div className='w-100 section-content flex-row-reverse align-items-start gap-3'>
              <div className='d-flex flex-column justify-content-center align-items-start form-image gap-3' style={{flex: '1 1 0'}}>
                <p className='text-center ticket' style={{maxWidth: 'min(100%, 768px)'}}>Если вам необходима консультация, вы хотите приобрести продукцию "Ventus Fresh" или обратиться к представителям 
                компании с предложением - заполните форму, и мы свяжемся с вами!</p>
                <img className='ticket' loading="lazy" style={{maxWidth: 'min(100%, 768px)'}} src="/images/home/20943659.webp" alt="" />
              </div>
              <CForm className='ticket'></CForm>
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
  <Page></Page>
);

export default Page