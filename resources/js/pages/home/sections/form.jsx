import Section from '@layout/section'
import Loader from '@components/loader'
import Check from '@components/check';
import { useEffect, useState } from 'react';
import PhoneInput from 'react-phone-input-2'
import axios from 'axios';
import 'react-phone-input-2/lib/style.css'

function Form() {
  const [isValid, setIsValid] = useState(false)
  const [status, setStatus] = useState('input')
  const [phone, setPhone] = useState(null);
  const [name, setName] = useState(null)
  const [subject, setSubject] = useState(0)
  const [count, setCount] = useState(null)
  const [description, setDescription] = useState(null)
  const [clientType, setClientType] = useState(0)
  const [color, setColor] = useState(0)

  useEffect(()=>{
    validate()
  }, [name, phone, count, description])

  useEffect(()=>{
    subject==2?setColor(0):setColor(null)
    subject==2?setCount(1):setCount(null)
    subject==4??setDescription(null)
  }, [subject])

  function validate(){
    try{
      let _isValid = phone.length==11 && name.length>0
      if(subject==2) _isValid = _isValid && count!=null && count>0
      if(subject==4) _isValid = _isValid && description!=null && description.length>0
      setIsValid(_isValid)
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
      client_type: clientType,
      name: name,
      phone: phone,
      subject: subject,
      description: description,
      count: count,
      color: color
    })
  }

  return (
    <Section id="form" sectionClassName="form">
      <h2 id='fast-link-form'>Оставить заявку</h2>
      <p className='text-center desktop mb-3'>Заполните форму, и наш специалист свяжется с вами в течении часа</p>
      <div className='w-100 section-content flex-row-reverse align-items-start'>
        <div className='w-50 mb-4 d-flex flex-column justify-content-center align-items-center' style={{aspectRatio: '1/1'}}>
          <img loading="lazy" style={{maxWidth: 'min(100%, 35rem)'}} src="/images/home/20943659.webp" alt="" />
          <p className='text-center mobile tablet'>Заполните форму, и наш специалист свяжется с вами в течении часа</p>
        </div>
        <form className='my-form w-50' action="" id='form-element'>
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
            <label htmlFor="subject">Тема обращения</label>
            {subject==1 && <p className='text-danger height-showup'>Только для юр.лиц</p>}
            <select className="my-input" style={{cursor: 'pointer'}} onChange={e=>setSubject(e.target.value)} value={subject} required name="subject" id="subject">
              <option style={{cursor: 'pointer'}} value="0">Не указано</option>
              <option style={{cursor: 'pointer'}} value="1">Заказать бесплатный образец</option>
              <option style={{cursor: 'pointer'}} value="2">Сделать заказ</option>
              <option style={{cursor: 'pointer'}} value="3">Заявка на сотрудничество</option>
              <option style={{cursor: 'pointer'}} value="4">Другое</option>
            </select>
          </div>
          {subject=='2' && <div className='d-flex flex-column gap-2 height-showup'>
            <label htmlFor="count">Желаемое количество продукции</label>
            <input
              onChange={e=>setCount(e.target.value)}
              type="number"
              id='count'
              name='count'
              min={1}
              required
              defaultValue={count}
              className={`my-input ${count>0?'':'invalid'}`}
            />
          </div>}
          {subject=='2' && <div className='d-flex flex-column gap-2 height-showup'>
            <label htmlFor="color">Цвет</label>
            <select className="my-input" style={{cursor: 'pointer'}} onChange={e=>setColor(e.target.value)} value={color} required name="color" id="color">
              <option style={{cursor: 'pointer'}} value="0">Белый</option>
              <option style={{cursor: 'pointer'}} value="1">Черный</option>
              <option style={{cursor: 'pointer'}} value="2">На заказ</option>
            </select>
          </div>}
          {subject=='4' && <div className='d-flex flex-column gap-2 height-showup'>
            <label htmlFor="description">Описание</label>
            <textarea
              className={`${description==null || description.length>0?'':'invalid'}`}
              placeholder='Как мы можем вам помочь?'
              onChange={e=>setDescription(e.target.value)}
              name="description"
              id="description"
              required
            ></textarea>
          </div>}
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
  );
}

export default Form;