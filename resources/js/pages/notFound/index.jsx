import Header from '@layout/header'
import Footer from '@layout/footer'
import './index.scss'
import SetTitle from '@components/lib/setTitle'

function NotFound(){
  return (
    <>
      <SetTitle title={"Страница не найдена | VENTUS OK 400"}></SetTitle>
      <Header></Header>
      <main className='d-flex align-items-center justify-content-center'>
        Страница не найдена
      </main>
      <Footer></Footer>
    </>
  )
}

export default NotFound