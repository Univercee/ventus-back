import Header from '@layout/header'
import Footer from '@layout/footer'
import Section from '@layout/section'
import objects from '@data/objects.json'
import ObjectCard from '@components/objects/card'
import './index.scss'
import ReactDOM from 'react-dom/client';

function Page(){

  return (
    <>
      <Header></Header>
      <main>
      <h2>Наши объекты</h2>
        <Section id="objects" sectionClassName="objects">
          {objects.map(el => (
            <ObjectCard key={el.id} data={el}></ObjectCard>
          ))}
        </Section>
      </main>
      <Footer></Footer>
    </>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <Page></Page>
);

export default Page