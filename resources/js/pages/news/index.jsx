import Header from '@layout/header'
import Footer from '@layout/footer'
import Section from '@layout/section'
import Categories from '@components/blog/categories'
import News from '@components/blog/news'
import { useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import store from '@libs/store'
import './index.scss'
import { Provider, useDispatch, useSelector } from 'react-redux'
import { fetchNewsById } from '@libs/store/features/news'
import ReactDOM from 'react-dom/client';

const splitPath = window.location.pathname.split('/')
const id = splitPath[splitPath.length-1]

function Page(){
  const dispatch = useDispatch()
  const data = useSelector(state => state.news.current)
  const status = useSelector(state => state.news.status)

  useEffect(()=>{
    dispatch(fetchNewsById(id))
  }, [])

  useEffect(()=>{
    if(status==='fulfilled') {
      document.title = data.title
    }
  }, [status])

  return (
    <>
      <Header></Header>
      <main>
        {status==='fulfilled' && data.id && <Section sectionClassName={'blog'} sectionClassNameVariation='blog__news-page'>
          <div className='blog__news'>
            <News
              created_at={data.created_at}
              text={data.text}
              title={data.title}
              categories={data.categories}
              images={data.images}
              id={data.id}
            ></News>
          </div>
          <div className='blog__nav mt-4'>
            <Categories setter={()=>{}} noactive></Categories>
          </div>
        </Section>}
      </main>
      <Footer></Footer>
    </>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <BrowserRouter>
      <Page></Page>
    </BrowserRouter>
  </Provider>
);

export default Page