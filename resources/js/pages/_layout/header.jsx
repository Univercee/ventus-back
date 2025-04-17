import { useEffect, useState } from "react"
import BarsToggler from "@components/bars-toggler"
import links from '@data/links.json'
import markets from '@data/markets.json'
import FormModal from "@components/form-modal"

function Header({className='', showHeaderBgPosition = 0}){
  const [isOpen, setIsOpen] = useState(false)
  const [scrollPosition, setScrollPosition] = useState(0)
  const [showForm, setShowForm] = useState(false)

  useEffect(()=>{
    document.body.style.overflow = isOpen&&window.innerWidth<=576?'hidden':'auto'
  }, [isOpen])

  useEffect(()=>{
    setScrollPosition(window.scrollY)
    window.addEventListener('scroll', (e)=>{
      setScrollPosition(window.scrollY)
    })
    
  }, [])

  function onLinkClick(){
    setIsOpen(false)
  }

  function toggle(){
    setIsOpen(o => !o)
  }

  function closeForm(){
    setShowForm(false)
  }

  function openForm(){
    setIsOpen(false)
    setShowForm(true)
  }

  return (
    <>
      <header className={`header ${className}`}>
        <div  className={`header__wrapper ${scrollPosition>showHeaderBgPosition?'bg-white shadow':''}`} style={{top: isOpen?'-7rem':'0'}}>
          <div className="px-4">
            <div className='header__content'>
              <div className="d-flex flex-column">
                <a href={"/"}><img style={{height: '2.5rem'}} src="/images/shared/logo-dark.webp" alt="Логотип VentusFresh" /></a>
                <div className="header__logo-text">Приточная вентиляция</div>
              </div>
              <div className="d-flex w-100 justify-content-between align-items-center desktop-only">
                <div className={`d-flex link-group`}>
                  <a className={`link-group__item ${window.location.pathname=='/'?'active':''}`} href={'/'}>Главная</a>
                  <a className={`link-group__item ${window.location.pathname=='/about'?'active':''}`} href={'/about'}>О компании</a>
                  <a className={`link-group__item ${window.location.pathname=='/blog'?'active':''}`} href={'/blog'}>Блог</a>
                  <a className={`link-group__item ${window.location.pathname=='/videos'?'active':''}`} href={'/videos'}>Видео</a>
                  <a className={`link-group__item ${window.location.pathname=='/objects'?'active':''}`} href={'/objects'}>Завершенные объекты</a>
                  <a className={`link-group__item ${window.location.pathname=='/contacts'?'active':''}`} href={'/contacts'}>Контакты</a>
                </div>
                <div className="d-flex gap-5">
                  <div className='gap-3 align-items-center d-none d-xxl-flex'>
                    <a href={links.instagram.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.instagram.image} alt="instagram" /></a>
                    <a href={links.telegram.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.telegram.image} alt="telegram" /></a>
                    <a href={links.vk.link}><img  style={{height: '1.7rem'}} src={links.vk.image} alt="vk" /></a>
                    <a href={links.youtube.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.youtube.image} alt="youtube" /></a>
                    <a href={links.rutube.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.rutube.image} alt="rubute" /></a>
                  </div>
                  <div className='d-flex gap-3 align-items-center header__markets mx-2'>
                    <a href={markets.wb.link}><img loading="lazy" style={{height: '1.7rem'}} src={markets.wb.imageSm} alt="wildberries" /></a>
                    <a href={markets.ozon.link}><img loading="lazy" style={{height: '1.7rem'}} src={markets.ozon.imageSm} alt="ozon" /></a>
                    <a href={markets.yaMarket.link}><img loading="lazy" style={{height: '1.7rem'}} src={markets.yaMarket.imageSm} alt="yandex market" /></a>
                  </div>
                  <div className='d-flex flex-column justify-content-center desktop'>
                    <a className='link' href="tel:+74953637776">+7 (495) 363-77-76</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="tablet">
          {showForm && <FormModal close={closeForm}></FormModal>}
          <div className="nav-toggler">
            <BarsToggler isOpen={isOpen} toggle={toggle}></BarsToggler>
          </div>
          <nav className={isOpen?'open shadow':''}>
            <div>
              <div className={`d-flex gap-4 flex-column`}>
                <a className="header__link" onClick={onLinkClick} href={'/'}>Главная</a>
                <a className="header__link" onClick={onLinkClick} href={'/about'}>О компании</a>
                <a className="header__link" onClick={onLinkClick} href={'/blog'}>Блог</a>
                <a className="header__link" onClick={onLinkClick} href={'/videos'}>Видео</a>
                <a className="header__link" onClick={onLinkClick} href={'/objects'}>Завершенные объекты</a>
                <a className="header__link" onClick={onLinkClick} href={'/contacts'}>Контакты</a>
              </div>
            </div>
            <div className="d-flex flex-column align-items-center justify-content-between gap-3">
              <button onClick={openForm} className="my-button w-100">Оставить заявку</button>
              <div className='d-flex gap-3'>
                <a href={links.instagram.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.instagram.image} alt="instagram" /></a>
                <a href={links.telegram.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.telegram.image} alt="telegram" /></a>
                <a href={links.vk.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.vk.image} alt="vk" /></a>
                <a href={links.youtube.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.youtube.image} alt="youtube" /></a>
                <a href={links.rutube.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.rutube.image} alt="rutube" /></a>
              </div>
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
    </>
  )
}

export default Header   