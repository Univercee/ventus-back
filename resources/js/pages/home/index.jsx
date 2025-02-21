import Header from '@layout/header'
import Footer from '@layout/footer'
import Preview from '@pages/home/sections/preview'
import Partners from '@pages/home/sections/partners'
import Form from '@pages/home/sections/form'
import About from '@pages/home/sections/about'
import { createRoot } from 'react-dom/client';

function Page(){
  return (
    <> 
      <Header></Header>
      <main style={{paddingTop: 0}}>
        <Preview></Preview>
        <About></About>
        <Partners></Partners>
        <Form></Form>
      </main>
      <Footer></Footer>
    </>
  )
}

const root = createRoot(document.getElementById('root'));
root.render(
  <Page></Page>
);

export default Page