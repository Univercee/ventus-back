import docs from '@data/docs.json'

const _docs = Object.assign(docs, {}).filter(el => (el.name != 'Рекомендационное письмо от ГК САМОЛЕТ.pdf'))
_docs.forEach(el => {el.linkName = el.name.split('.')[0]})

function Footer(){
  return (
    <footer className='footer'>
      <div className="container-lg text-white">
        <div className="footer__wrapper">

          <div className="d-flex gap-4 footer__links justify-content-center">
            <ul className="d-flex flex-column">
              <h2 className="footer__title">Компания</h2>
              <a href="/about" className="footer__link"><li>О компании</li></a>
              <a href="/contacts" className="footer__link"><li>Контакты</li></a>
              <a href="/objects" className="footer__link"><li>Завершенные объекты</li></a>
              <a href="/news" className="footer__link"><li>Новости</li></a>
              <a href="/videos" className="footer__link"><li>Видео</li></a>
            </ul>
            <ul className="d-flex flex-column">
              <h2 className="footer__title">Документы</h2>
              {_docs.map((el, i)=>(
                <a key={i} target="_blank" href={el.link} className="footer__link"><li>{el.linkName}</li></a>
              ))}
            </ul>
            <ul className="d-flex flex-column">
              <h2 className="footer__title">Контакты</h2>
              <a href="tel:+74953637776" className="footer__link"><li>+7 (495) 363-77-76</li></a>
              <a href="mailto:info@ventus-fresh.ru" className="footer__link"><li>info@ventus-fresh.ru</li></a>
            </ul>
          </div>

          <div className="footer__logo">
            <img src="/images/shared/logo.webp" alt="logo" className="mb-2"/>
            <p className="footer__logo__text">Оконный приточный вентиляционный клапан Ventus OK 400. Соответствует ГОСТ - 23166-2021</p>
            <a className="footer__logo__text" href="https://www.freepik.com">Icons by Freepik</a>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer