import docs from '@data/docs.json'

const _docs = Object.assign(docs, {}).filter(el => (el.name != 'Рекомендационное письмо от ГК САМОЛЕТ.pdf'))
_docs.forEach(el => {el.linkName = el.name.split('.')[0]})

function Footer(){
  return (
    <footer>
      <div className="container-lg text-white">
        <div className="footer__wrapper">
          <div className="d-flex gap-4 footer__links justify-content-center">
            <ul className="d-flex flex-column">
              <h2 className="footer__title">Компания</h2>
              <a href="/" className="footer__link"><li>Главная</li></a>
              <a href="/about" className="footer__link"><li>О компании</li></a>
              <a href="/products" className="footer__link"><li>Продукция</li></a>
              <a href="/docs" className="footer__link"><li>Документы</li></a>
              <a href="/contacts" className="footer__link"><li>Контакты</li></a>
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
            <p>© ООО "Вентус-Фреш"</p>
            <p className="footer__logo__text">Инновационные решения в области вентиляции</p>
            <br />
            <p className="footer__logo__text">Designed & coded by <a className='text-decoration-underline' href="https://github.com/Univercee">Aleksandr Ostromogilskii</a></p>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer