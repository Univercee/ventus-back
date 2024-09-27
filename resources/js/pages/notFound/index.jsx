import Header from '@layout/header'
import Footer from '@layout/footer'
import './index.scss'

function NotFound(){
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

export default NotFound