import BarsToggler from "@components/bars-toggler"
import markets from '@data/markets.json'
import { FlipButton } from '@components/buttons/index'

function Header(){
  return (
    <header className="header">
      <div className="header__wrapper bg-white shadow">
        <div className='header__content'>
          <a href={"/"}><img style={{height: '2.5rem'}} src="/images/shared/logo-dark.webp" alt="Логотип VentusFresh" /></a>
          <div className="d-flex w-100 justify-content-between align-items-center desktop-only">
            <div className={`d-flex link-group`}>
              <FlipButton href="/" backText="Главная" frontText="Главная"></FlipButton>
              <FlipButton href="/about" backText="О компании" frontText="О компании"></FlipButton>
              <FlipButton href="/products" backText="Продукция" frontText="Продукция"></FlipButton>
              <FlipButton href="/docs" backText="Документы" frontText="Документы"></FlipButton>
              <FlipButton href="/contacts" backText="Контакты" frontText="Контакты"></FlipButton>
            </div>
            <div className="d-flex gap-5">
              <div className='d-flex gap-3 align-items-center header__markets mx-2'>
                <a href={markets.wb.link}><img loading="lazy" style={{height: '1.7rem'}} src={markets.wb.imageSm} alt="wildberries" /></a>
                <a href={markets.ozon.link}><img loading="lazy" style={{height: '1.7rem'}} src={markets.ozon.imageSm} alt="ozon" /></a>
                <a href={markets.yaMarket.link}><img loading="lazy" style={{height: '1.7rem'}} src={markets.yaMarket.imageSm} alt="yandex market" /></a>
              </div>
              <div className='d-flex flex-column justify-content-center desktop'>
                <FlipButton href="tel:+74953637776" backText="+7 (495) 363-77-76" frontText="+7 (495) 363-77-76"></FlipButton>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="navigation" className="tablet">
        <div className="nav-toggler">
          <a id="nav-toggler-open" href="#navigation">
            <BarsToggler isOpen={false}></BarsToggler>
          </a>
          <a id="nav-toggler-close" href="#empty">
            <BarsToggler isOpen={true}></BarsToggler>
          </a>
        </div>
        <nav className="shadow">
          <div className={`d-flex gap-4 flex-column`}>
            <FlipButton href="/" backText="Главная" frontText="Главная"></FlipButton>
            <FlipButton href="/about" backText="О компании" frontText="О компании"></FlipButton>
            <FlipButton href="/products" backText="Продукция" frontText="Продукция"></FlipButton>
            <FlipButton href="/docs" backText="Документы" frontText="Документы"></FlipButton>
            <FlipButton href="/contacts" backText="Контакты" frontText="Контакты"></FlipButton>
          </div>
          <div className="d-flex flex-column align-items-center justify-content-between gap-3">
            <div className="header__markets">
              <a href={markets.yaMarket.link} className="header__icon"><img loading="lazy" src={markets.yaMarket.image} alt={markets.yaMarket.alt}/></a>
              <a href={markets.wb.link} className="header__icon"><img loading="lazy" style={{height: '15px'}} src={markets.wb.image} alt={markets.wb.alt}/></a>
              <a href={markets.ozon.link} className="header__icon"><img loading="lazy" style={{height: '12px'}} src={markets.ozon.image} alt={markets.ozon.alt}/></a>
            </div>
            <ul className="header__contacts">
              <a className="link" href="tel:+74953637776"><li>+7 (495) 363-77-76</li></a>
            </ul>
            <a href="https://ventus-fresh.ru/"><img  src="/images/shared/logo-dark.webp" alt="logo" className="header__logo"/></a>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header   