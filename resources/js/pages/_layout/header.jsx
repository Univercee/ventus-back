import { useEffect, useState } from "react"
import BarsToggler from "@components/lib/bars-toggler"
import links from '@data/links.json'
import markets from '@data/markets.json'
import { useLocation } from 'react-router-dom'
import { Link } from "react-router-dom";

function Header(){
  const [isOpen, setIsOpen] = useState(false)
  const [scrollPosition, setScrollPosition] = useState(0)
  const location = useLocation()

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

  function scrollToForm(){
    document.getElementById('form-element').scrollIntoView()
  }

  return (
    <>
      <header className="header">
        <div  className={`header__wrapper bg-white ${scrollPosition>0?'shadow':''}`} style={{top: isOpen?'-7rem':'0'}}>
          <div className="px-4">
            <div className='header__content'>
              <div className="d-flex flex-column">
                <Link to={"/"}><img style={{height: '2.5rem'}} src="/images/logo-dark.webp" alt="Логотип VentusFresh" /></Link>
                <div className="header__logo-text">Приточная вентиляция</div>
              </div>
              <div className="d-flex w-100 justify-content-between align-items-center desktop-only">
                <div className={`d-flex link-group`}>
                  <Link className={`link-group__item ${location.pathname=='/'?'active':''}`} to={'/'}>Главная</Link>
                  <Link className={`link-group__item ${location.pathname=='/about'?'active':''}`} to={'/about'}>О компании</Link>
                  <Link className={`link-group__item ${location.pathname=='/blog'?'active':''}`} to={'/blog'}>Блог</Link>
                  <Link className={`link-group__item ${location.pathname=='/videos'?'active':''}`} to={'/videos'}>Видео</Link>
                  <Link className={`link-group__item ${location.pathname=='/objects'?'active':''}`} to={'/objects'}>Завершенные объекты</Link>
                  <Link className={`link-group__item ${location.pathname=='/contacts'?'active':''}`} to={'/contacts'}>Контакты</Link>
                </div>
                <div className="d-flex gap-5">
                  <div className='gap-3 align-items-center d-none d-xxl-flex'>
                    <a href={links.instagram.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.instagram.image} alt="instagram" /></a>
                    <a href={links.telegram.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.telegram.image} alt="telegram" /></a>
                    <a href={links.vk.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.vk.image} alt="vk" /></a>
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
          <div className="nav-toggler">
            <BarsToggler isOpen={isOpen} toggle={toggle}></BarsToggler>
          </div>
          <nav className={isOpen?'open':''}>
            <div>
              <div className={`d-flex gap-4 flex-column`}>
                <Link className="header__link" onClick={onLinkClick} to={'/'}>Главная</Link>
                <Link className="header__link" onClick={onLinkClick} to={'/about'}>О компании</Link>
                <Link className="header__link" onClick={onLinkClick} to={'/blog'}>Блог</Link>
                <Link className="header__link" onClick={onLinkClick} to={'/videos'}>Видео</Link>
                <Link className="header__link" onClick={onLinkClick} to={'/objects'}>Завершенные объекты</Link>
                <Link className="header__link" onClick={onLinkClick} to={'/contacts'}>Контакты</Link>
              </div>
            </div>
            <div className="d-flex flex-column align-items-center justify-content-between gap-3">
              <a onClick={scrollToForm}><button onClick={onLinkClick} className="my-button w-100">Оставить заявку</button></a>
              <div className='d-flex gap-3'>
                <a href={links.instagram.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.instagram.image} alt="" /></a>
                <a href={links.telegram.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.telegram.image} alt="" /></a>
                <a href={links.vk.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.vk.image} alt="" /></a>
                <a href={links.youtube.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.youtube.image} alt="" /></a>
                <a href={links.rutube.link}><img loading="lazy" style={{height: '1.7rem'}} src={links.rutube.image} alt="" /></a>
              </div>
              <div className="header__markets">
                <a href={markets.yaMarket.link} className="header__icon"><img src={markets.yaMarket.image} alt={markets.yaMarket.alt}/></a>
                <a href={markets.wb.link} className="header__icon"><img style={{height: '15px'}} src={markets.wb.image} alt={markets.wb.alt}/></a>
                <a href={markets.ozon.link} className="header__icon"><img style={{height: '12px'}} src={markets.ozon.image} alt={markets.ozon.alt}/></a>
              </div>
              <ul className="header__contacts">
                <a className="link" href="tel:+74953637776"><li>+7 (495) 363-77-76</li></a>
                <a className="link" href="tel:+79686443717"><li>+7 (968) 644-37-17</li></a>
              </ul>
              <a href="https://ventus-fresh.ru/"><img loading="lazy" src="/images/logo-dark.webp" alt="logo" className="header__logo"/></a>
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}

export default Header   