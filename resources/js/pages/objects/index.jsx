import Header from '@layout/header'
import Footer from '@layout/footer'
import Section from '@layout/section'
import objects from '@data/objects.json'
import ObjectCard from '@components/objects/card'
import './index.scss'
import SetTitle from '@components/lib/setTitle'

function Page(){

  return (
    <>
      <SetTitle title={"Завершенные объекты | VENTUS OK 400"}></SetTitle>
      <Header></Header>
      <main>
      <h2>Наши объекты</h2>
        <Section id="objects" sectionClassName="objects">
          <div className='d-flex flex-wrap gap-4'>
            {objects.map(el => (
              <ObjectCard key={el.id} data={el}></ObjectCard>
            ))}
          </div>
        </Section>
      </main>
      <Footer></Footer>
    </>
  )
}

export default Page