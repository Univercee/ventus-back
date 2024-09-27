import Header from '@layout/header'
import Footer from '@layout/footer'
import Section from '@layout/section'
import Categories from '@components/blog/categories'
import News from '@components/blog/news'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import './index.scss'
import { useDispatch, useSelector } from 'react-redux'
import { fetchNewsById } from '@libs/store/features/news'
import SEO from '@layout/SEO'

function Page(){
  const dispatch = useDispatch()
  const data = useSelector(state => state.news.current)
  const status = useSelector(state => state.news.status)
  const { id } = useParams()

  useEffect(()=>{
    dispatch(fetchNewsById(id))
  }, [])

  function formatDate(date){
    return new Date(date).toUTCString()
  }

  return (
    <>
      <SEO
        title={`${data.title}`}
        description={`Новость Ventus Fresh от ${formatDate(data.created_at)} - ${data.title}`}
        type={"article"}
        canonical={`https://ventus-fresh.ru/blog/${id}`}
      >
      </SEO>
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
          <div className='blog__nav'>
            <Categories setter={()=>{}} noactive></Categories>
          </div>
        </Section>}
      </main>
      <Footer></Footer>
    </>
  )
}

export default Page