import Header from '@layout/header'
import Preview from '@components/sections/preview'
import Advantages from '@components/sections/advantages'
import Colors from '@components/sections/colors'
import Service from '@components/sections/service'
import Partners from '@components/sections/partners'
import Documents from '@components/sections/documents'
import Form from '@components/sections/form'
import ReactDOM from 'react-dom/client';
import { useState } from 'react'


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
    </>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Page></Page>
);

export default Page