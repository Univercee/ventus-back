function Footer(){
  return (
    <footer>
      <div className="container-lg text-white">
        <div className="footer__wrapper">

          <div className="d-flex gap-4 footer__links justify-content-center">
            <ul className="d-flex flex-column">
              <h4>Контакты</h4>
              <a href="tel:+74953637776" className="footer__link"><li>+7 (495) 363-77-76</li></a>
              <a href="tel:+79686443717" className="footer__link"><li>+7 (968) 644-37-17</li></a>
              <a href="mailto:info@ventus-fresh.ru" className="footer__link"><li>info@ventus-fresh.ru</li></a>
            </ul>
          </div>

          <div className="footer__logo">
            <img src="/images/logo.webp" alt="logo" className="mb-2"/>
            <p className="footer__logo__text">Оконный приточный вентиляционный клапан Ventus OK 400. Соответствует ГОСТ - 23166-2021</p>
            <a className="footer__logo__text" href="https://www.freepik.com">Icons by Freepik</a>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer