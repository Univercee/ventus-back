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
import Stories from '@components/stories'
import './index.scss'
import SetTitle from '@components/lib/setTitle'


function Home(){
  return (
    <>    
      <SetTitle title={"VENTUS OK 400 - Оконный клапан приточной вентиляции"}></SetTitle>
      <Header></Header>
      <main style={{paddingTop: 0}}>
        <Preview></Preview>
        {/* <Stories></Stories> */}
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