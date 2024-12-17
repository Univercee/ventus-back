import Header from '@layout/header'
import ReactDOM from 'react-dom/client';
import './index.scss'

function Page(){
  return (
    <>
      <Header></Header>
      <main className='d-flex align-items-center justify-content-center'>
        Страница не найдена
      </main>
    </>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Page></Page>
);

export default Page