import CForm from '@components/form';
import Section from '@layout/section'

function Form() {
  return (
    <Section id="form" sectionClassName="form">
      <h2 id='fast-link-form'>Оставить заявку</h2>
      <div className='w-100 section-content flex-row-reverse align-items-start gap-3'>
        <div className='d-flex flex-column justify-content-center align-items-start form-image gap-3' style={{flex: '1 1 0'}}>
          <p className='text-center ticket' style={{maxWidth: 'min(100%, 35rem)'}}>Если вам необходима консультация, вы хотите приобрести продукцию "Ventus Fresh" или обратиться к представителям 
          компании с предложением - заполните форму, и мы свяжемся с вами!</p>
          <img className='ticket' loading="lazy" style={{maxWidth: 'min(100%, 35rem)'}} src="/images/home/20943659.webp" alt="" />
        </div>
        <CForm className='ticket'></CForm>
      </div>
    </Section>
  );
}

export default Form;