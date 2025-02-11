import { useState } from 'react';
import Section from '@layout/section'
import FormModal from '@components/form-modal'
import ColorPicker from '@components/color-picker';

function Colors() {
  const [color, setColor] = useState(null)
  const [showForm, setShowForm] = useState(false)

  function closeForm(){
    setShowForm(false)
  }

  function openForm(_color){
    setColor(_color)
    setShowForm(true)
  }

  return (
    <Section id="colors" sectionClassName="colors">
      {showForm && <FormModal close={closeForm} clientType={0} subject={2} color={color}></FormModal>}
      <h2 id='fast-link-colors'>Цветовая палитра</h2>
      <div className='d-flex gap-3 section-content'>
        <div className='d-flex flex-wrap gap-5 justify-content-center'>
          <p className='w-100 mb-3 text-center'>Выберите один из базовых цветов, которые всегда в наличии на нашем складе</p>
          <div className='my-card shadow colors__color-card p-0' style={{'--delay': `.2s`}}>
            <div style={{backgroundColor: 'whitesmoke', height: '20%', borderRadius: '.75rem .75rem 0 0'}}></div>
            <div className='d-flex flex-column text-center align-items-center justify-content-between flex-grow-1 p-3'>
              <div><h6>RAL 9003 (Белый)</h6></div>
              <a onClick={()=>{openForm(0)}}><button className='my-button my-button_medium'>Заказать</button></a>
            </div>
          </div>
          <div className='my-card shadow colors__color-card p-0' style={{'--delay': `0s`}}>
            <div style={{backgroundColor: 'black', height: '20%', borderRadius: '.75rem .75rem 0 0'}}></div>
            <div className='d-flex flex-column text-center align-items-center justify-content-between flex-grow-1 p-3'>
              <div><h6>RAL 9005 (Черный)</h6></div>
              <a onClick={()=>{openForm(1)}}><button className='my-button my-button_medium'>Заказать</button></a>
            </div>
          </div>
          <div className='my-card shadow colors__color-card p-0' style={{'--delay': `0s`}}>
            <div style={{backgroundColor: '#3F2D27', height: '20%', borderRadius: '.75rem .75rem 0 0'}}></div>
            <div className='d-flex flex-column text-center align-items-center justify-content-between flex-grow-1 p-3'>
              <div><h6>RAL 8017 (Коричневый)</h6></div>
              <a onClick={()=>{openForm(3)}}><button className='my-button my-button_medium'>Заказать</button></a>
            </div>
          </div>
        </div>
        <div className='colors__separator'></div>
        <div className='d-flex flex-column justify-content-start flex-grow-1'>
          <p className='mb-3 text-center'>Или любой цвет на ваш выбор, и мы выполним ваш заказ в течении 45 дней</p>
          <div className='my-card shadow align-self-center colors__color-card p-0' style={{'--delay': `.8s`}}>
            <div style={{backgroundColor: '#3572EF', height: '20%', borderRadius: '.75rem .75rem 0 0'}}></div>
            <div className='d-flex flex-column text-center align-items-center justify-content-between flex-grow-1 p-3'>
              <ColorPicker></ColorPicker>
              <a onClick={()=>{openForm(2)}}><button className='my-button my-button_medium'>Заказать</button></a>
            </div>
          </div>
          <p className='note mt-2 text-center'>Доступны любые цвета. Для получения подробной информации <span className='link'onClick={openForm}>свяжитесь</span> с нашим специалистом</p>
        </div>
      </div>
    </Section>
  );
}

export default Colors;