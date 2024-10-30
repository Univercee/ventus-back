import { createSearchParams, Link, useSearchParams } from 'react-router-dom'
import './index.scss'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCategories } from '@libs/store/features/categories'
import CategoriesSkeleton from '@components/blog/skeletons/categories'

function Component({setter, noactive=false}){
  const categories = useSelector(state => state.categories.data)
  const categoriesStatus = useSelector(state => state.categories.status)
  const [category, setCategory] = useState(null)
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(fetchCategories())
  }, [])

  useEffect(()=>{
    setCategory(searchParams.get('category'))
  }, [searchParams])

  useEffect(()=>{
    setter(category)
  }, [category])

  function getSearchParams(_category){
    const search = createSearchParams(searchParams)
    _category?search.set('category', _category):search.delete('category')
    search.delete('page')
    return createSearchParams(search).toString()
  }

  return(
    <div className='news-categories'>
      <h3>Рубрики</h3>
      <div className='news-categories__wrapper'>
        {categoriesStatus==='idle' || categoriesStatus==='pending' && <CategoriesSkeleton></CategoriesSkeleton>}
        {categoriesStatus==='fulfilled' &&
          <>
            <a key={0} className={`news-category ${!noactive&&!category?'active':''}`} href={'/blog'}>Все новости</a>
            {categories.map(el=>(
              <a key={el.id} className={`news-category ${!noactive&&category==el.name?'active':''}`} href={`/blog?category=${el.name}`}>{el.name}</a>
            ))}
          </>
        }
        {categoriesStatus==='error' && <div>Произошла ошибка, попробуйте позже</div>}
      </div>
    </div>
  )
}

export default Component