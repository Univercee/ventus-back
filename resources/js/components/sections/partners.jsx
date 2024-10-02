import Section from '@layout/section'
import partners from '@data/partners.json'

function Partners() {

  function createTable(rows, columns){
    let grid = []
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < columns; j++) {
        let img = <img src="" alt="" />
        if(i*columns+j < partners.length){
          img = <img src={partners[i*columns+j]["image"]} style={{transform: `scale(${partners[i*columns+j]["scale"]})`}} alt={partners[i*columns+j]["link"]} />
        }
        grid.push(<a href={partners[i*columns+j]["link"]} target='_blank' key={i*columns+j} className={`partners__table__logo ${j==0?'first-column':''} ${j==columns-1?'last-column':''} ${i==0?'first-row':''} ${i==rows-1?'last-row':''}`}>
          {img}
        </a>)
      }
    }
    return grid;
  }

  return (
    <Section id="partners" sectionClassName="partners">
      <h2 className='mb-4 text-center'>Наши партнеры</h2>
      <div className='partners__table desktop'>
        {createTable(3, 5)}
      </div>
      <div className='partners__table mobile'>
        {createTable(5, 3)}
      </div>
      
    </Section>
  );
}

export default Partners;