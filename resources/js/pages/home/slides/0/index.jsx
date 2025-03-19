
import docs from '@data/docs.json'

const docName = 'Протокол испытаний от МИНОБРНАУКИ РФ.pdf'
const el = docs.find(el => el.name == docName)

function Component({progress, gltf}){
  function scrollToSection(id){
    const el = document.getElementById(id)
    el.scrollIntoView()
  }

  return (
    <div className='slide0' style={{'--progress': progress}}>
      <div>
        <div className='slide0__title__flag'>
          <div className='d-flex gap-1 align-items-center'>
            <img src="images/home/russia.png" style={{width: '25px', marginRight: '5px'}} alt="" />
            <h3 style={{marginTop: '5px', whiteSpace: 'nowrap'}}>Сделано в России</h3>
          </div>
        </div>
        <h1 className='slide0__title corner-borders'>
          Вентиляционный<br /> 
          клапан<br />
          <span className='color-blue-dark'>Ventus OK 400</span>
        </h1>
        <ul className='fast-link-wrapper'>
          <li><a onClick={()=>{scrollToSection('fast-link-documents')}} className='fast-link'>Документация <img src="images/shared/link.svg" alt="" style={{width: '1em'}} /></a></li>
          <li><a onClick={()=>{scrollToSection('fast-link-service')}} className='fast-link'>Установка <img src="images/shared/link.svg" alt="" style={{width: '1em'}} /></a></li>
          <li><a onClick={()=>{scrollToSection('fast-link-advantages')}} className='fast-link'>Характеристики <img src="images/shared/link.svg" alt="" style={{width: '1em'}} /></a></li>
          <li><a onClick={()=>{scrollToSection('fast-link-colors')}} className='fast-link'>Цвета <img src="images/shared/link.svg" alt="" style={{width: '1em'}} /></a></li>
          <li><a onClick={()=>{scrollToSection('fast-link-partners')}} className='fast-link'>Партнеры <img src="images/shared/link.svg" alt="" style={{width: '1em'}} /></a></li>
          <li><a onClick={()=>{scrollToSection('fast-link-form')}} className='fast-link'>Оставить заявку <img src="images/shared/link.svg" alt="" style={{width: '1em'}} /></a></li>
        </ul>
        <div className='d-flex gap-1 mt-2 fast-link align-items-center' style={{width: 'max-content'}}>
          <img loading="lazy" style={{height: '1rem'}} src="/images/shared/pdf_3997593.png" alt="pdf" />
          <a target="_blank" href={el.link}>{el.name}</a>
          <img src="images/shared/link.svg" alt="" style={{width: '1em'}} />
        </div>
        <div className='slide0__grid'>
          <div className='slide0__grid__item'>
            <img loading='lazy' src="/images/preview/1.webp" alt="" />
            <h5>Против<br /> духоты<br /> в помещении</h5>
          </div>
          <div className='slide0__grid__item'>
            <img loading='lazy' src="/images/preview/2.webp" alt="" />
            <h5>Против<br /> уличного<br /> шума</h5>
          </div>
          <div className='slide0__grid__item'>
            <img loading='lazy' src="/images/preview/3.webp" alt="" />
            <h5>Против<br /> открытых<br /> сквозняков</h5>
          </div>
          <div className='slide0__grid__item'>
            <img loading='lazy' src="/images/preview/4.webp" alt="" />
            <h5>Против<br /> аллергенов<br /> и пыльцы</h5>
          </div>
        </div>
      </div>
      <div 
        className='slide0__2'
        style={{
          '--progress': progress,
          position: 'absolute',
          bottom: 0,
          left: 'calc(50% - 7px)',
          zIndex: 9999,
        }}>
      </div>
    </div>
  )
}

export default Component