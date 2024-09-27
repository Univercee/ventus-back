import Section from '@layout/section'
import Card from '@components/lib/card';

function Advantages() {
  return (
    <Section id="advantages" sectionClassName="advantages">
      <div className='d-flex justify-content-center gap-4 flex-wrap mb-5'>
        <Card
          img='/images/medal_1996137.png'
          title='Соответствует ГОСТу'
          text='Наш клапан изготовлен согласно требованиям ГОСТ 23166-2021'
          animationDelay={.2}
          className='my-card-100'
        ></Card>
        <Card
          img='/images/best-price_5619121.png'
          title='Лучшая цена на рынке'
          text='Мы предлагаем лучшую цену на рынке приточных клапанов'
          animationDelay={.4}
          className='my-card-100'
        ></Card>
        <Card
          img='/images/coat-arms_1846152.png'
          title='Произведено в России'
          text='Клапан VENTUS OK 400 производится в России'
          animationDelay={.6}
          className='my-card-100'
        ></Card>
      </div>
      <div>
        <p className='note'>*подробная информация доступна в разделе <a className='link' href="/#documents">Документы</a></p>
      </div>
    </Section>
  );
}

export default Advantages;