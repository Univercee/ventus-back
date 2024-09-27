import Header from '@layout/header'
import Footer from '@layout/footer'
import Section from '@layout/section'
import NewsPreview from '@components/blog/newsPreview'
import NewsSkeleton from '@components/blog/skeletons/news'
import Categories from '@components/blog/categories'
import Search from '@components/blog/search'
import Pagination from '@components/lib/pagination'
import { fetchNews } from '@libs/store/features/news'
import { useSelector, useDispatch } from 'react-redux'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import './index.scss'
import SEO from '@layout/SEO'

function Blog(){
  const news = useSelector(state => state.news.data)
  const pagesCount = useSelector(state => state.news.pagesCount)
  const newsStatus = useSelector(state => state.news.status)
  const [category, setCategory] = useState(null)
  const [resetPagination, setResetPagination] = useState(false)
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch()

  useEffect(()=>{
    if(resetPagination) setResetPagination(false)
  }, [resetPagination])

  useEffect(()=>{
    dispatch(fetchNews())
  }, [searchParams])

  return (
    <>
      <SEO
        title={"VENTUS OK 400 - Новости"}
        description={"Все о компании Ventus Fresh. Все новости компании Ventus Fresh"}
        type={"website"}
        canonical={`https://ventus-fresh.ru/blog`}
      >
      </SEO>
      <Header></Header>
      <main>
        <Section sectionClassName={'blog'}>
          <div className='blog__news'>
            {newsStatus==='idle' || newsStatus==='pending' && <>
              <div className='blog__news-wrapper'>
                <NewsSkeleton></NewsSkeleton>
                <NewsSkeleton></NewsSkeleton>
              </div>
            </>}
            {newsStatus==='fulfilled' &&
            <>
              <div className='blog__news-wrapper'>
                { news.length > 0 &&
                  news.map((el)=>(
                    <NewsPreview
                      key={el.id}
                      created_at={el.created_at}
                      text={el.text}
                      title={el.title}
                      categories={el.categories}
                      images={el.images}
                      id={el.id}
                    ></NewsPreview>
                  ))
                }
                { news.length <= 0 &&
                  <div className='d-flex flex-column align-items-center'>
                    <p className='text-center'>По вашему запросу ничего не найдено</p>
                    {category && <Link to={'/blog'} className='link link_light text-center'>Смотреть все новости</Link>}
                  </div>
                }
              </div>
              <Pagination
                resetPagination={resetPagination}
                count={pagesCount}
              ></Pagination>
            </>
            }
            {newsStatus==='error'|| newsStatus==='rejected' && <div className='d-flex flex-column align-items-center'>
              <p className='text-center'>Произошла ошибка, попробуйте позже</p>
              <Link to={'/'} className='link link_light text-center'>На главную</Link>
            </div>}
          </div>
          <nav className='blog__nav'>
            <Search></Search>
            <Categories setter={setCategory}></Categories>
          </nav>
        </Section>
      </main>
      <Footer></Footer>
    </>
  )
}

export default Blog