import Header from '@layout/header'
import Footer from '@layout/footer'
import Preview from '@components/sections/preview'
import Advantages from '@components/sections/advantages'
import Complectation from '@components/sections/complectation'
import Colors from '@components/sections/colors'
import Service from '@components/sections/service'
import Partners from '@components/sections/partners'
import Documents from '@components/sections/Documents'
import Form from '@components/sections/form'
import './index.scss'
import SEO from '@layout/SEO'

function Home(){
  return (
    <>    
      <SEO
        title={"VENTUS OK 400 - Оконный клапан приточной вентиляции"}
        description={"Эффективное решение для притока свежего воздуха в жилые и коммерческие помещения. Обеспечивает высокую пропускную способность, надежность и простоту монтажа."}
        type={"website"}
        canonical={`https://ventus-fresh.ru`}
      >
      </SEO>
      <Header></Header>
      <main style={{paddingTop: 0}}>
        <Preview></Preview>
        <Advantages></Advantages>
        <Complectation></Complectation>
        <Colors></Colors>
        <Service></Service>
        <Partners></Partners>
        <Documents></Documents>
        <Form></Form>
      </main>
      <Footer></Footer>
    </>
  )
}

export default Home