import Section from '@layout/section'
import objects from '@data/objects.json'

function Partners() {
  return (
    <Section id="partners" sectionClassName="partners">
      <h2>Строительные компании выбирают <span style={{borderBottom: 'solid #3572EF 5px'}}>Ventus Fresh</span>!</h2>
      <div className='partners__image-wrapper'>
        {objects.map((object)=>(
          <div key={object.id}>
            <img className='partners__image' src={object.image} alt="" />
            <div className=''>
              <p><b>{object.developer}</b></p>
              <div className='partners__separator'></div>
              <h5>{object.name}</h5>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default Partners;