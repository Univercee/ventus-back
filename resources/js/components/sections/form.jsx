import Section from '@layout/section'
import Loader from '@components/lib/loader'
import Check from '@components/lib/check';
import { useEffect, useState } from 'react';
import PhoneInput from 'react-phone-input-2'
import axios from 'axios';
import 'react-phone-input-2/lib/style.css'

function Form() {
  const [isValid, setIsValid] = useState(false)
  const [status, setStatus] = useState('input')
  const [phone, setPhone] = useState(null);
  const [name, setName] = useState(null)
  const [count, setCount] = useState(0)
  const [clientType, setClientType] = useState(0)

  useEffect(()=>{
    validate()
  }, [name, phone])

  function validate(){
    try{
      setIsValid(phone.length==11 && name.length>0)
    }catch{
      setIsValid(false)
    }
  }

  function sendForm(e){
    e.preventDefault()
    validate()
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
      count: count,
      type: "Заявка на покупку"
    })
  }

  return (
    <Section id="form" sectionClassName="form">
      <h2>Оставить заявку</h2>
      <p className='mb-4 text-center'>Заполните форму, и наш специалист свяжется с вами в течении часа</p>
      <div className='d-flex w-100 section-content'>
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
          <div className='d-flex flex-column gap-2'>
            <label htmlFor="count">Желаемое количество продукции</label>
            <input onChange={e=>setCount(e.target.value)} type="number" id='count' min={0} required/>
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
        <div className='w-50 d-flex justify-content-center align-items-center'>
          <img className='img-vector' src="/images/20943659.webp" alt="" />
        </div>
      </div>
    </Section>
  );
}

export default Form;