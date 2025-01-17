<form class="my-form w-50" action="" id="form-element">
   <div class="d-flex flex-column gap-2">
      <label for="client_type">Тип клиента</label>
      <select class="my-input" required="" name="" id="client_type" style="cursor: pointer;">
         <option value="0" style="cursor: pointer;">Физическое лицо</option>
         <option value="1" style="cursor: pointer;">Юридическое лицо</option>
      </select>
   </div>
   <div class="d-flex flex-column gap-2"><label for="name">Ваше имя</label><input class="my-input " id="name" type="text" placeholder="Иван Иванов" required=""></div>
   <div class="d-flex flex-column gap-2">
      <label for="phone">Номер телефона</label>
      <div class=" react-tel-input ">
         <input class="form-control my-input " placeholder="+7 (495) 123-45-67" type="tel" name="phone" required="" value="+7">
         <div class="flag-dropdown " style="border: none; background-color: transparent; border-radius: 0px;">
            <div class="selected-flag" title="Russia: + 7" tabindex="-1" role="button" aria-haspopup="listbox">
               <div class="flag ru"></div>
            </div>
         </div>
      </div>
   </div>
   <div id="form" class="d-flex flex-column gap-2">
      <label for="subject">Тема обращения</label>
      <p class="text-danger height-showup" id="subject-message"></p>
      <select class="my-input" required="" name="subject" id="subject" style="cursor: pointer;">
         <option value="0" style="cursor: pointer;">Не указано</option>
         <option value="1" style="cursor: pointer;">Заказать бесплатный образец</option>
         <option value="2" style="cursor: pointer;">Сделать заказ</option>
         <option value="3" style="cursor: pointer;">Заявка на сотрудничество</option>
         <option value="4" style="cursor: pointer;">Другое</option>
      </select>
   </div>
   <div id="form-fields-wrapper"></div>
   <div class="w-100 d-flex justify-content-center" style="height: 7rem;">
      <div class="w-100">
         <button class="my-button w-100" type="submit">Отправить</button>
         <div class="note">При отправке заявки вы соглашаетесь на <a href="/private-policy" class="link">обработку персональных данных</a></div>
      </div>
   </div>
</form>

<script>
  let isValid = {
    phone: true,
    name: true,
    count: true,
    description: true
  }
  let status = 'input'
  let phone = ''
  let name = ''
  let subject = 0
  let count = 1
  let description = ''
  let clientType = 0
  let color = 0

  document.getElementById('subject').addEventListener('change', (e)=>{
   const _subject = e.target.value
   const message = document.getElementById(`subject-message`)
   const fieldsWrapper = document.getElementById('form-fields-wrapper')

   if(_subject == 0) {
       message.innerHTML = ''
      fieldsWrapper.innerHTML = ''
   }

   else if(_subject == 1) {
      message.innerHTML = 'Только для юр.лиц'
      fieldsWrapper.innerHTML = ''
   }

   else if(_subject == 2) {
      message.innerHTML = ''
      fieldsWrapper.innerHTML = `<div class="d-flex flex-column gap-2 height-showup" style="margin-bottom: 2rem;">
         <label for="count">Количество</label>
         <input type="number" id="count" name="count" min="1" required class="my-input" value="1">
      </div>
      <div class="d-flex flex-column gap-2 height-showup">
         <label for="color">Цвет</label>
         <select class="my-input" required name="color" id="color" style="cursor: pointer;">
            <option value="0" style="cursor: pointer;">Белый</option>
            <option value="1" style="cursor: pointer;">Черный</option>
            <option value="2" style="cursor: pointer;">На заказ</option>
         </select>
      </div>`
   }

   else if(_subject == 3) {
      message.innerHTML = ''
      fieldsWrapper.innerHTML = ''
   }

   else if(_subject == 4) {
      message.innerHTML = ''
      fieldsWrapper.innerHTML = `<div class="d-flex flex-column gap-2 height-showup">
         <label for="description">Описание</label>
         <textarea class="" placeholder="Как мы можем вам помочь?" name="description" id="description" required></textarea>
      </div>`
   }

   onChangeValidate()
   subject = e.target.value
  })

//   useEffect(()=>{
//     onChangeValidate()
//   }, [name, phone, count, description])

//   useEffect(()=>{
//     subject==2 ? color=0 : color=null
//     subject==2 ? count=1 : count=null
//     if(subject==4) description=null
//   }, [subject])

  function onChangeValidate(){
    isValid = {
      phone: phone.length>=11 || phone.length==0,
      name: true,
      count: subject!=2 || (count && count.length>0 && count>0),
      description: subject!=4 || (description!=null && description.length>0)
    }
  }

  function onSendValidate(){
   isValid = {
      phone: phone.length>=11,
      name: name.length>0,
      count: subject!=2 || (count && count.length>0 && count>0),
      description: subject!=4 || (description!=null && description.length>0)
   }
  }

  function checkIsValid(){
    Object.values(isValid).every(el => el===true)
  }

  function sendForm(e){
    e.preventDefault()
    onSendValidate()
    if(!checkIsValid()) return
      status = 'loading'

    setTimeout(()=>{
      status = 'loaded'
    }, 1500)
    setTimeout(()=>{
      status = 'input'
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
</script>