import Section from '@layout/section'
import Modal from '@components/modal';

function Complectation() {
  return (
    <Section id="complectation" sectionClassName="complectation">
      <h2>Комплектация</h2>
      <div className='d-flex section-content'>
        <div className='w-50 d-flex align-items-center' style={{marginLeft:'-2.3%'}}>
          <img loading="lazy" className='w-100' src="/images/home/product_2.webp"  alt="Вентиляционный клапан Ventus OK 400" />
        </div>
        <div className='w-50 mt-5'>
          <div className='d-flex justify-content-center flex-wrap gap-3'>
            <div style={{minWidth: '15rem'}} className='flex-grow-1 w-50'>
              <Modal className='w-100 h-100' animationDelay={0}>
                <h5>Сменный фильтр</h5>
                <p>Очищает приточный воздух и уменьшает уличный шум. Уменьшение уровня шума до <span className='text-nowrap'>40дБА</span></p>
              </Modal>
            </div>
            <div style={{minWidth: '15rem'}} className='flex-grow-1 w-50'>
              <Modal className=' w-100 h-100' animationDelay={.1}>
                <h5>Решётка с регулировкой</h5>
                <p>Позволяет изменять объём и направление приточного воздуха. Обеспечивает воздухообмен в комнате до <span className='text-nowrap'>40м&#179;/ч</span></p>
              </Modal>
            </div>
            <div style={{minWidth: '15rem'}} className='flex-grow-1 w-50'>
              <Modal className='w-100 h-100' animationDelay={.2}>
                <h5>Наружный козырек</h5>
                <p>Не допускает попадание влаги в помещение и оснащен антимоскитной сеткой</p>
              </Modal>
            </div>
          </div>
          {/* <div className='mt-3'>
            <p className='note'>*помимо клапана в комплект входят паспорт продукта и инструкция по установке. Вы можете ознакомиться с ними в разделе <a className='link' href="#documents">Документы</a></p>
          </div> */}
        </div>
      </div>
    </Section>
  );
}

export default Complectation;