import Section from '@layout/section'
import partners from '@data/partners.json'
import FormModal from '@components/form-modal'
import { useState } from 'react'

function Partners() {
  const [showForm, setShowForm] = useState(false)

  function closeForm(){
    setShowForm(false)
  }

  function openForm(){
    setShowForm(true)
  }

  function createTable(rows, columns){
    let grid = []
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < columns; j++) {
        let img = <img src="" alt="" />
        
        if(i*columns+j < partners.length){
          img = <img loading="lazy" src={partners[i*columns+j]["image"]} style={{transform: `scale(${partners[i*columns+j]["scale"]})`}} alt={partners[i*columns+j]["link"]} />
        }
        else return grid
        grid.push(<a href={partners[i*columns+j]["link"]} target='_blank' key={i*columns+j} className={`partners__table__logo ${j==0?'first-column':''} ${j==columns-1?'last-column':''} ${i==0?'first-row':''} ${i==rows-1?'last-row':''}`}>
          {img}
        </a>)
      }
    }
    return grid;
  }

  return (
    <Section id="partners" sectionClassName="partners">
      {showForm && <FormModal close={closeForm} _clientType={1} _subject={3}></FormModal>}
      <h2 className='mb-4 text-center' id='fast-link-partners'>Наши партнеры</h2>
      <div className='section-content flex-column align-items-center gap-5'>
        <div className='section-content'>
          <div style={{aspectRatio: '1.4/1', flexShrink: 0}} className='w-50 align-self-center mb-3'>
            <img loading="lazy"  src="/images/home/partnership.webp" className='w-100' alt="Партнерство" />
          </div>          
          <div className='d-flex flex-column align-items-center'>
            <p>
              Мы уверены, что благодаря нашим партнерам, мы сможем продолжать предоставлять высококачественные услуги и решения, которые соответствуют самым высоким стандартам качества. Мы высоко ценим их поддержку и надеемся на дальнейшее совместное развитие!
              <br/>
              <br/>
              Если вы хотите стать нашим партнером или узнать больше о том, как мы можем сотрудничать, не стесняйтесь связаться с нами!
            </p>
            <div className='flex-grow-1 d-flex align-items-center my-4'>
              <div className='d-flex flex-column align-items-center gap-3'>
                <div>
                  <a onClick={openForm}><button className='my-button'>Оставить заявку на сотрудничество</button></a>
                  <p className='note text-center mt-1'>Наш специалист свяжется с вами течении часа</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='partners__table desktop'>
          {createTable(4, 5)}
        </div>
        <div className='partners__table mobile'>
          {createTable(6, 3)}
        </div>
      </div>
    </Section>
  );
}

export default Partners;