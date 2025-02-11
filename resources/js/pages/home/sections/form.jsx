import Section from '@layout/section'
import Loader from '@components/loader'
import Check from '@components/check';
import { useEffect, useState } from 'react';
import axios from 'axios';import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';


function Form({_clientType=0, _subject=4, _color=0, onSend=()=>{}, showHeader=true}) {
  const [isMobile, setIsMobile] = useState(false)

  const [status, setStatus] = useState('input')
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [subject, setSubject] = useState(_subject)
  const [count, setCount] = useState(1)
  const [description, setDescription] = useState('')
  const [clientType, setClientType] = useState(_clientType)
  const [color, setColor] = useState(_color)

  const [phoneIsValid, setPhoneIsValid] = useState(true)
  const [nameIsValid, setNameIsValid] = useState(true)
  const [companyNameIsValid, setCompanyNameIsValid] = useState('')
  const [countIsValid, setCountIsValid] = useState(true)
  const [descriptionIsValid, setDescriptionIsValid] = useState(true)

  useEffect(()=>{
    onResize()
    window.addEventListener('resize', onResize)
    return ()=>{
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(()=>{
    onChangeValidate()
  }, [name, phone, count, description, subject])

  useEffect(()=>{
    subject==2?setColor(0):setColor(null)
    subject==2?setCount(1):setCount(null)
    subject==4??setDescription(null)
  }, [subject])

  function onChangeValidate(){   
    setPhoneIsValid(phone.length===10 || phone.length===0)
    setNameIsValid(true)
    setCompanyNameIsValid(true)
    setCountIsValid(subject!=2 || (count != null && count.toString().length>0 && count>0))
    setDescriptionIsValid(true)
  }

  function onSendValidate(){
    setPhoneIsValid(phone.length===10)
    setNameIsValid(name.length>0)
    setCompanyNameIsValid(clientType!=1 || companyName.length>0)
    setCountIsValid(subject!=2 || (count != null && count.toString().length>0 && count>0))
    setDescriptionIsValid(subject!=4 || (description!=null && description.length>0))
  }

  function checkIsValid(){
    return (phone.length===10) &&
          (name.length>0) &&
          (subject!=2 || (count != null && count.toString().length>0 && count>0)) &&
          (subject!=4 || (description!=null && description.length>0))
  }

  function sendForm(e){
    e.preventDefault()
    onSendValidate()
    if(!checkIsValid()) return
    setStatus('loading')

    setTimeout(()=>{
      setStatus('loaded')
    }, 1500)
    setTimeout(()=>{
      onSend()
      setStatus('input')
    }, 3000) 
    
    axios.post('/api/send', {
      client_type: clientType,
      name: name,
      companyName: companyName,
      phone: phone,
      subject: subject,
      description: description,
      count: count,
      color: color
    })
  }

  function onResize(){
    setIsMobile(window.innerWidth <= 768)
  }

  return (
    <Section id="form" sectionClassName="form">
      {showHeader && <h2 id='fast-link-form'>Оставить заявку</h2>}
      {showHeader && <p className='text-center desktop mb-3'>Заполните форму, и наш специалист свяжется с вами в течении часа</p>}
      <div className='w-100 section-content flex-row-reverse align-items-start justify-content-center'>
        {showHeader && <div className='w-50 mb-4 d-flex flex-column justify-content-center align-items-center form-image' style={{aspectRatio: '1/1'}}>
          <img loading="lazy" style={{maxWidth: 'min(100%, 35rem)'}} src="/images/home/20943659.webp" alt="" />
        </div>}
        <form className='my-form w-50' action="" id='form-element'>
          <div className='d-flex flex-column gap-2'>
            <label htmlFor="client_type">Тип клиента</label>
            <select
              className="my-input"
              style={{cursor: 'pointer'}}
              onChange={e=>setClientType(e.target.value)}
              value={clientType}
              required
              id="client_type"
            >
              <option style={{cursor: 'pointer'}} value="0">Физическое лицо</option>
              <option style={{cursor: 'pointer'}} value="1">Юридическое лицо</option>
            </select>
          </div>
          {clientType == 1 && <div className='d-flex flex-column gap-2'>
            <label htmlFor="company-name">Компания</label>
            <input
              className={`my-input ${companyNameIsValid?'':'invalid'}`}
              id='company_name'
              type="text"
              placeholder='ООО "ВЕНТУС-ФРЕШ"'
              onChange={e => setCompanyName(e.target.value)}
              value={companyName}
              required
            />
          </div>}
          <div className='d-flex flex-column gap-2'>
            <label htmlFor="name">Контактное лицо</label>
            <input
              className={`my-input ${nameIsValid?'':'invalid'}`}
              id='name'
              type="text"
              placeholder='Иван Иванов'
              onChange={e => setName(e.target.value)}
              value={name}
              required
            />
          </div>
          <div className='d-flex flex-column gap-2'>
            <label htmlFor="phone">Номер телефона</label>
            <div className='position-relative'>
              <span className='country-code'>+7</span>
              <input
                required
                value={phone}
                placeholder='4951234567'
                className={`my-input ${phoneIsValid?'':'invalid'}`}
                style={{paddingLeft: '1.5rem'}}
                onChange={e => setPhone(e.target.value)}
                type='tel'
                maxLength={10}
              />
            </div>
          </div>
          <div className='d-flex flex-column gap-2'>
            <label htmlFor="subject">Тема обращения</label>
            <select
              className="my-input"
              style={{cursor: 'pointer'}}
              onChange={e=>setSubject(e.target.value)}
              value={subject}
              required
              name="subject"
              id="subject"
            >
              <option style={{cursor: 'pointer'}} value="0">Не указано</option>
              {clientType==1 && <option style={{cursor: 'pointer'}} value="1">Заказать бесплатный образец</option>}
              <option style={{cursor: 'pointer'}} value="2">Сделать заказ</option>
              <option style={{cursor: 'pointer'}} value="3">Заявка на сотрудничество</option>
              <option style={{cursor: 'pointer'}} value="4">Другое</option>
            </select>
          </div>
          {subject=='2' && <div className='d-flex flex-column gap-2 height-showup'>
            <label htmlFor="count">Количество</label>
            <input
              onChange={e=>setCount(e.target.value)}
              type="number"
              id='count'
              name='count'
              min={1}
              required
              value={count}
              className={`my-input ${countIsValid?'':'invalid'}`}
            />
          </div>}
          {subject=='2' && <div className='d-flex flex-column gap-2 height-showup'>
            <label htmlFor="color">Цвет</label>
            <select
              className="my-input"
              style={{cursor: 'pointer'}}
              onChange={e=>setColor(e.target.value)}
              value={color}
              required
              name="color"
              id="color"
            >
              <option style={{cursor: 'pointer'}} value="4">RAL 9003(Белый)</option>
              <option style={{cursor: 'pointer'}} value="1">RAL 9005(Черный)</option>
              <option style={{cursor: 'pointer'}} value="3">RAL 8017(Коричневый)</option>
              <option style={{cursor: 'pointer'}} value="2">На заказ</option>
            </select>
          </div>}
          {subject=='4' && <div className='d-flex flex-column gap-2 height-showup'>
            <label htmlFor="description">Описание</label>
            <textarea
              className={`${descriptionIsValid?'':'invalid'}`}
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