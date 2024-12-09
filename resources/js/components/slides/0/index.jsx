import MouseScroll from '@components/lib/mouse-scroll'
import './index.scss'

function Component({progress, gltf}){
  return (
    <div className='slide0' style={{'--progress': progress}}>
      <div>
        <div className='slide0__title__flag'>
          <div className='d-flex gap-1 align-items-center'>
            <img src="images/preview/russia.png" style={{width: '25px', marginRight: '5px'}} alt="" />
            <h3 style={{marginTop: '5px', whiteSpace: 'nowrap'}}>Сделано в России</h3>
          </div>
        </div>
        <h1 className='slide0__title corner-borders'>
          Вентиляционный<br /> 
          клапан<br />
          <span className='color-blue-dark'>Ventus OK 400</span>
        </h1>
        <div className='slide0__grid'>
          <div className='slide0__grid__item'>
            <img src="/images/preview/1.webp" alt="" />
            <h5>Против<br /> духоты<br /> в помещении</h5>
          </div>
          <div className='slide0__grid__item'>
            <img src="/images/preview/2.webp" alt="" />
            <h5>Против<br /> уличного<br /> шума</h5>
          </div>
          <div className='slide0__grid__item'>
            <img src="/images/preview/3.webp" alt="" />
            <h5>Против<br /> открытых<br /> сквозняков</h5>
          </div>
          <div className='slide0__grid__item'>
            <img src="/images/preview/4.webp" alt="" />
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
        <MouseScroll></MouseScroll>
      </div>
    </div>
  )
}

export default Component