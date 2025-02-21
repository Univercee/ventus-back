import Section from '@layout/section'
import Loader from '@components/loader'
import Check from '@components/check';
import { useEffect, useState } from 'react';
import axios from 'axios';import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';


function Form({onSend=()=>{}, showHeader=true}) {
  const [isMobile, setIsMobile] = useState(false)

  const [status, setStatus] = useState('input')
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const [phoneIsValid, setPhoneIsValid] = useState(true)
  const [nameIsValid, setNameIsValid] = useState(true)

  useEffect(()=>{
    onResize()
    window.addEventListener('resize', onResize)
    return ()=>{
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(()=>{
    onChangeValidate()
  }, [name, phone, description])

  function onChangeValidate(){   
    setPhoneIsValid(phone.length===10 || phone.length===0)
    setNameIsValid(true)
  }

  function onSendValidate(){
    setPhoneIsValid(phone.length===10)
    setNameIsValid(name.length>0)
  }

  function checkIsValid(){
    return (phone.length===10) && (name.length>0)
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
      name: name,
      phone: phone,
      description: description,
    })
  }

  function onResize(){
    setIsMobile(window.innerWidth <= 768)
  }

  return (
    <Section id="form" sectionClassName="form">
      <div className='w-100 section-content flex-row-reverse align-items-start justify-content-center gap-5'>
        {showHeader && <div className='w-50 d-flex flex-column justify-content-center align-items-center form-image'>
          <DotLottieReact
            src="https://lottie.host/6aeb2fac-2963-438c-9a93-66a5cc46c307/jGVd78TWG6.lottie"
            autoplay
            loop
          />
          <h2 id='fast-link-form'>Свяжитесь с нами!</h2>
          <p className='text-center'>
            Если вам необходима консультация, вы хотите приобрести продукцию "Ventus Fresh" или обратиться к представителям 
            компании с предложением - заполните форму, и мы свяжемся с вами!
          </p>
        </div>}
        <form className='my-form w-50 align-self-end' action="" id='form-element'>
          <div className='d-flex flex-column gap-2'>
            <label htmlFor="name">Контактное лицо<span style={{color: 'red'}}>*</span></label>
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
            <label htmlFor="phone">Номер телефона<span style={{color: 'red'}}>*</span></label>
            <div className='position-relative'>
              <span className='country-code'>+7</span>
              <input
                required
                value={phone}
                placeholder='(495) 123 45 67'
                className={`my-input ${phoneIsValid?'':'invalid'}`}
                style={{paddingLeft: '1.5rem'}}
                onChange={e => setPhone(e.target.value)}
                type='tel'
                maxLength={10}
              />
            </div>
          </div>
          <div className='d-flex flex-column gap-2 height-showup'>
            <label htmlFor="description">Описание</label>
            <textarea
              placeholder='Как мы можем вам помочь?'
              onChange={e=>setDescription(e.target.value)}
              name="description"
              id="description"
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
  );
}

export default Form;