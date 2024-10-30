import Header from '@layout/header'
import Footer from '@layout/footer'
import './index.scss'
import ReactDOM from 'react-dom/client';

function Page(){
  return (
    <>
      <Header></Header>
      <main className='d-flex align-items-center justify-content-center'>
        Страница не найдена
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