import Loader from '@components/loader'
import Check from '@components/check';
import Error from '@components/error';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { SmartCaptcha } from '@yandex/smart-captcha';

function Component({onSend=()=>{}, className=''}) {
  const [status, setStatus] = useState('input')
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [token, setToken] = useState('');
  const [resetCaptcha, setResetCaptcha] = useState(Date.now());

  const [phoneIsValid, setPhoneIsValid] = useState(true)
  const [nameIsValid, setNameIsValid] = useState(true)

  useEffect(()=>{
    window.addEventListener('sendForm', sendForm) 
    window.addEventListener('validateForm', validateForm)
  }, [])


  useEffect(()=>{
    onChangeValidate()
    let isValid = checkIsValid()
    window.dispatchEvent(new CustomEvent(isValid?'enableNext':'disableNext'))

    window.removeEventListener('sendForm', sendForm)
    window.addEventListener('sendForm', sendForm)

    window.removeEventListener('validateForm', validateForm)
    window.addEventListener('validateForm', validateForm)
    
  }, [name, phone, token])

  function validateForm(){
    window.dispatchEvent(new CustomEvent(checkIsValid()?'enableNext':'disableNext'))
  }

  function onChangeValidate(){   
    setPhoneIsValid(phone.length===10 || phone.length===0)
    setNameIsValid(true)
  }

  function onSendValidate(){
    setPhoneIsValid(phone.length===10)
    setNameIsValid(name.length>0)
  }

  function checkIsValid(){
    return (phone.length===10) &&
          (name.length>0) &&
          token.length>0
  }

  function sendForm(){
    onSendValidate()
    if(!checkIsValid()) return
    
    console.log('dispatch');

    axios.post('/api/send', {
      name: name,
      phone: phone,
      description: description,
      token: token
    }).finally(()=>{
      onSend()
      setStatus('input')
      setToken('')
      setPhone('')
      setName('')
      setDescription('')
      setResetCaptcha(i => i+1)
    })
  }

  return (
    <form className={`${className} my-form`} action="" id='form-element' style={{height: 'max-content'}}>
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
        <label htmlFor="description">Доп. информация</label>
        <textarea
          placeholder='...'
          onChange={e=>setDescription(e.target.value)}
          name="description"
          id="description"
          required
        ></textarea>
      </div>
      <div className='w-100 d-flex justify-content-start' style={{height: '102px'}}>
        <SmartCaptcha sitekey={process.env.SMARTCAPTCHA_CLIENT_KEY} onSuccess={setToken} key={resetCaptcha}/>
      </div>
      <div className='w-100 d-flex justify-content-center'>
        {status == 'input' && <div className='w-100'>
          <div className='note'>При отправке заявки вы соглашаетесь на <a href="/private-policy" className='link'>обработку персональных данных</a></div>
        </div>}
        {status=='loading' && <Loader></Loader>}
        {status=='success' && <Check></Check>}
        {status=='error' && <Error></Error>}
      </div>
    </form>
  );
}

export default Component;