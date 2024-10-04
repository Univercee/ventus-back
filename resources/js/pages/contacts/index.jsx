import Header from '@layout/header'
import Footer from '@layout/footer'
import Section from '@layout/section'
import Loader from '@components/lib/loader'
import Check from '@components/lib/check';
import distributors from '@data/distributors.json'
import agents from '@data/agents.json'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import './index.scss'

function Contacts(){
  const ya_map = useRef()
  const [map_added, setMapAdded] = useState(false)
  const script = document.createElement("script")
  script.src = "https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3Aa238e66b42d7ec768320037ff68381141ae26de3160cd6465af3b3891c09a505&amp;width=589&amp;height=400&amp;lang=ru_RU&amp;scroll=true"
  script.async = true

  const [isValid, setIsValid] = useState(false)
  const [status, setStatus] = useState('input')
  const [phone, setPhone] = useState(null);
  const [name, setName] = useState(null)
  const [clientType, setClientType] = useState(0)
  const [description, setDescription] = useState(null)

  
  useEffect(()=>{
    if(map_added || !ya_map.current) return
    ya_map.current.appendChild(script)
    setMapAdded(true)
  }, [])

  useEffect(()=>{
    validate()
  }, [name, phone, description])

  function validate(){
    try{
      setIsValid(phone.length==11 && name.length>0 && description.length>0)
    }catch{
      setIsValid(false)
    }
  }

  function sendForm(e){
    e.preventDefault()
    validate()
    if(description===null) setDescription("")
    if(phone===null) setPhone("")
    if(name===null) setName("")
    if(!isValid) return
    setStatus('loading')

    setTimeout(()=>{
      setStatus('loaded')
    }, 1500)
    setTimeout(()=>{
      setStatus('input')
    }, 3000) 
    
    axios.post('/api/send', {
      name: name,
      phone: phone,
      client_type: clientType,
      description: description,
      subject: 4
    })
  }
  return (
    <>
      <Header></Header>
      <main>
        <Section id="contacts" sectionClassName="contacts">
          <div className='contacts__ticket section-content'>
            <div className='d-flex flex-column align-self-start gap-4 w-50 p-4'>
              <div className='d-flex flex-column'>
                <h4>Адрес</h4>
                <p>Москва, Пресненская Набережная, 12, башня "Федерация", этаж 13, офис 29</p>
              </div>
              <div className='d-flex flex-column'>
                <h4>Отдел продаж</h4>
                <a className='link' href='tel:+79854469171' style={{textTransform: 'uppercase', width: 'max-content'}}>+7 (985)-466-91-71</a>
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
                      <Link to={`/contacts/distributors/${el.id}`} className='link' style={{marginRight: '5%'}}>Подробнее →</Link>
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
                      <Link to={`/contacts/agents/${el.id}`} className='link' style={{marginRight: '5%'}}>Подробнее →</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>
        <Section id="form" sectionClassName="form">
          <h2>Остались вопросы?</h2>
          <p className='text-center desktop mb-3'>Заполните форму, и наш специалист свяжется с вами в течении часа</p>
          <div className='w-100 section-content flex-row-reverse'>
            <div className='w-50 mb-4 d-flex flex-column justify-content-center align-items-center'>
              <img className='w-100' style={{maxWidth: '30rem'}} src="/images/20943659.webp" alt="" />
              <p className='text-center mobile tablet'>Заполните форму, и наш специалист свяжется с вами в течении часа</p>
            </div>
            <form className='my-form w-50' action="">
              <div className='d-flex flex-column gap-2'>
                <label htmlFor="client_type">Тип клиента</label>
                <select className="my-input" style={{cursor: 'pointer'}} onChange={e=>setClientType(e.target.value)} value={clientType} required name="" id="client_type">
                  <option style={{cursor: 'pointer'}} value="0">Физическое лицо</option>
                  <option style={{cursor: 'pointer'}} value="1">Юридическое лицо</option>
                </select>
              </div>
              <div className='d-flex flex-column gap-2'>
                <label htmlFor="name">Ваше имя</label>
                <input className={`my-input ${name===null||name.length>0?'':'invalid'}`} id='name' type="text" placeholder='Иван Иванов' onChange={e => setName(e.target.value)} required/>
              </div>
              <div className='d-flex flex-column gap-2'>
                <label htmlFor="phone">Номер телефона</label>
                <PhoneInput
                  value={'+7'}
                  placeholder='+7 (495) 123-4567'
                  country={'ru'}
                  countryCodeEditable={false}
                  disableDropdown={true}
                  inputProps={{
                    name: 'phone',
                    required: true
                  }}
                  buttonStyle={{
                    border: 'none',
                    backgroundColor: 'transparent',
                    borderRadius: 0
                  }}
                  inputClass={`my-input ${phone===null||phone.length==11?'':'invalid'}`}
                  onChange={phone => setPhone(phone)}
                ></PhoneInput>
              </div>
              <div className='d-flex flex-column gap-2 height-showup'>
                <label htmlFor="description">Описание</label>
                <textarea
                  className={`${description===null || description.length>0?'':'invalid'}`}
                  placeholder='Как мы можем вам помочь?'
                  onChange={e=>setDescription(e.target.value)}
                  name="description"
                  id="description"
                  required
                ></textarea>
              </div>
              <div className='w-100 d-flex justify-content-center' style={{height: '7rem'}}>
                {status == 'input' && <div className='w-100'>
                  <button className='my-button w-100' type='submit' onClick={e=>sendForm(e)}>Отправить</button>
                  <div className='note'>При отправке заявки вы соглашаетесь на <a href="/private-policy" className='link'>обработку персональных данных</a></div>
                </div>}
                {status=='loading' && <Loader></Loader>}
                {status=='loaded' && <Check></Check>}
              </div>
            </form>
          </div>
        </Section>
      </main>
      <Footer></Footer>
    </>
  )
}

export default Contacts