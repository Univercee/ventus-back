import Header from '@layout/header'
import Preview from '@pages/home/sections/preview'
import Advantages from '@pages/home/sections/advantages'
import Colors from '@pages/home/sections/colors'
import Service from '@pages/home/sections/service'
import Partners from '@pages/home/sections/partners'
import Documents from '@pages/home/sections/documents'
import Form from '@pages/home/sections/form'
import ReactDOM from 'react-dom/client';
import { useState } from 'react'
import Footer from '@layout/footer'


function Page(){
  const [showHeaderBgPosition, setShowHeaderBgPosition] = useState(0)

  return (
    <> 
      <Header className='appear' showHeaderBgPosition={showHeaderBgPosition}></Header>
      <main style={{paddingTop: 0}}>
        <Preview setShowHeaderBgPosition={setShowHeaderBgPosition}></Preview>
        <Advantages></Advantages>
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

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Page></Page>
);

export default Page