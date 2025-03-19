import Section from '@layout/section'
import Card from '@components/card';
import Row from '@components/row'
import markets from '@data/markets.json'
import FormModal from '@components/form-modal'
import { useState } from 'react';
import docs from '@data/docs.json'

const docName = 'Протокол испытаний от МИНОБРНАУКИ РФ.pdf'
const el = docs.find(el => el.name == docName)

function Advantages() {
  const [showForm, setShowForm] = useState(false)

  function closeForm(){
    setShowForm(false)
  }

  function openForm(){
    setShowForm(true)
  }

  return (
    <Section id="advantages" sectionClassName="advantages">
      {showForm && <FormModal close={closeForm}></FormModal>}
      <div className='d-flex justify-content-center gap-4 flex-wrap mb-4 w-100'>
        <Card
          img='/images/home/medal_1996137.webp'
          title='Соответствует ГОСТу'
          text={<span>Наш клапан изготовлен согласно требованиям <a href="https://docs.cntd.ru/document/1200179605" className='link text-decoration-underline'>ГОСТ 23166-2021</a> и <a href="https://docs.cntd.ru/document/573697256" className='link text-decoration-underline'>СП 60.13330.2020</a></span>}
          animationDelay={.2}
          className='advantages__item my-card-100'
        ></Card>
        <Card
          img='/images/home/best-price_5619121.webp'
          title='Лучшая цена на рынке'
          text='Мы предлагаем лучшую цену на рынке приточных клапанов'
          animationDelay={.4}
          className='advantages__item my-card-100'
        ></Card>
        <Card
          img='/images/home/coat-arms_1846152.webp'
          title='Произведено в России'
          text='Клапан VENTUS OK 400 производится в России'
          animationDelay={.6}
          className='advantages__item my-card-100'
        ></Card>
      </div>
      <div className='ticket w-100 mb-4 d-flex gap-4 section-content' style={{'--delay': '0.8s'}}>
        <div className='d-flex flex-column advantages__preview' style={{flex: '1 1 50%'}}>
            <div className='d-flex gap-3 align-items-center'>
              <a href={markets.wb.link}><img  style={{height: '2.5rem'}} src={markets.wb.imageSm} alt="wildberries" /></a>
              <a href={markets.ozon.link}><img  style={{height: '2.5rem'}} src={markets.ozon.imageSm} alt="ozon" /></a>
              <a href={markets.yaMarket.link}><img  style={{height: '2.5rem'}} src={markets.yaMarket.imageSm} alt="yandex market" /></a>
            </div>
            <div className='flex-grow-1 d-flex align-items-center w-100' style={{aspectRatio: '3.75/1'}}>
              <img loading='lazy' src="/images/home/product.webp" className='w-100'/>
            </div>
        </div>
        <div className='flex-grow-1 d-flex flex-column gap-2' style={{flex: '1 1 50%'}} id='fast-link-advantages'>
          <div className='d-flex flex-column gap-2 mb-2'>
            <Row name={"Воздухообмен (∆Р=100Па)"} value={"40м.куб/ч"}></Row>
            <Row name={"Индекс звукоизоляции"} value={"41дБ"}></Row>
            <Row name={"Габариты (мм)"} value={"25x20x400"}></Row>
            <Row name={"Тип установки"} value={"фрезеровочный"}></Row>
            <Row name={"Страна производства"} value={"Россия"}></Row>
          </div>
          <div className='d-flex gap-1 mb-4'>
            <img loading="lazy" style={{width: '25px', height: '27px'}} src="/images/shared/pdf_3997593.png" alt="pdf" />
            <a target="_blank" className='link align-self-end' href={el.link}>{el.name}</a>
          </div>
          <button className='my-button' onClick={openForm}>Заказать бесплатный <span className='text-nowrap'>образец <span className='text-danger'>*</span></span></button>
          <div className='text-danger'>*Только для юридических лиц</div>
        </div>
      </div>
      <div>
        <p className='note'>*сертификаты соответствия и информация о проведенных испытаниях доступна в разделе <a className='link' href="/#documents">Документы</a></p>
      </div>
    </Section>
  );
}

export default Advantages;