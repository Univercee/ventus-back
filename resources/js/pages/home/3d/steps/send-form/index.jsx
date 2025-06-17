import Form from './form';

function Component({modelName, color1, color2}){
  return (
    <div style={{position: 'absolute', left: '2rem', top: '6rem', display: 'flex', gap: '1rem', height: 0}}>
      
      <Form className='ticket'></Form>

      <div className='d-flex flex-column' style={{gap: '1rem'}}>
        <div className='ticket'>
          <div>Модель</div>
          <h3>{modelName}</h3>
        </div>
        <div className='ticket d-flex gap-4' style={{width: '20rem'}}>
          <div style={{flex: '1 1 50%'}}>
            <div className='mb-2'>Цвет клапана</div>
            <div 
              className='color-picker__item'
              style={{background: color1, width: '100%', aspectRatio: '16/9'}}
            >
            </div>
          </div>
          <div style={{flex: '1 1 50%'}}>
            <div className='mb-2'>Цвет козырька</div>
            <div 
              className='color-picker__item'
              style={{background: color2, width: '100%', aspectRatio: '16/9'}}
            >
            </div>
          </div>
        </div>
      </div>
      
    </div>
  )
}

export default Component