import Section from '@layout/section'
import docs from '@data/docs.json'

function Documents() {
  return (
    <Section id="documents" sectionClassName="documents">
      <h2 id="fast-link-documents">Документация</h2>
      <div className='d-flex flex-column gap-3'>
        {docs.map((el, i)=>(
          <div className='d-flex gap-1' key={i}>
            <img loading="lazy" style={{width: '25px', height: '27px'}} src="/images/shared/pdf_3997593.png" alt="pdf" />
            <a target="_blank" className='link align-self-end' href={el.link}>{el.name}</a>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default Documents;