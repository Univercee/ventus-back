<form class="my-form w-50" action="/api/send-minified" method="POST" id="form-element">
  <div class="d-flex flex-column gap-2">
    <label for="name">Ваше имя</label>
    <input class="my-input" name="name" id="name" type="text" placeholder="Иван Иванов" required="" value="">
  </div>
  <div class="d-flex flex-column gap-2">
    <label for="phone">Номер телефона</label>
    <div class="position-relative">
      <span class="country-code">+7</span>
      <input required="" name="phone" placeholder="(495) 123 45 67" class="my-input " type="tel" maxlength="10" value="" style="padding-left: 1.5rem;">
    </div>
  </div>
  <div class="d-flex flex-column gap-2 height-showup">
    <label for="description">Описание</label>
    <textarea class="" placeholder="Как мы можем вам помочь?" name="description" id="description"></textarea>
  </div>
  <div class="w-100 d-flex justify-content-center" style="height: 7rem;">
    <div class="w-100">
      <button class="my-button w-100" type="submit">Отправить</button>
      <div class="note">При отправке заявки вы соглашаетесь на <a href="/private-policy" class="link">обработку персональных данных</a>
      </div>
    </div>
  </div>
</form>