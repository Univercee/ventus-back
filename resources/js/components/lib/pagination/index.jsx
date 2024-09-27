import { createSearchParams, Link, useSearchParams } from 'react-router-dom'
import './index.scss'
import { useEffect, useState } from 'react';

function Component({count=1, resetPage}){
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(()=>{
    if(resetPage) reset()
  }, [resetPage])

  useEffect(()=>{
    if(searchParams.get('page')>count) reset() 
    else setCurrentPage(searchParams.get('page')?parseInt(searchParams.get('page')):1)
  }, [searchParams])

  function reset(){
    const search = createSearchParams(searchParams);
    search.delete('page')
    setCurrentPage(1)
    setSearchParams(search)
  }

  function getParamsString(page){
    const search = createSearchParams(searchParams);
    search.set('page', page)
    return createSearchParams(search).toString()
  }
  
  return(
    <div className='pagination'>
      {count<7 && <>
        {Array.from({length: count}).map((_,el) => (
          <Link
            to={{search: `${getParamsString(el+1)}`}}
            onClick={()=>{setCurrentPage(el+1)}}
            key={el}
            className={`pagination__page ${(el+1)==currentPage?'active':''}`}
          >
            {el+1}
          </Link>
        ))}
      </>}
      {count>=7 && <>
        {currentPage>=4 && <Link
          to={{search: `${getParamsString(1)}`}}
          onClick={()=>{setCurrentPage(1)}}
          key={'first-page'}
          className={`pagination__page ${1==currentPage?'active':''}`}
        >
          {1}
        </Link>}
        {currentPage>3 && <p className='pagination__page pagination__page_dots'>. . .</p>}
        {Array.from({length: count}, (el, i)=> i+1).slice(Math.max(currentPage-3, 0), Math.min(currentPage+2, count-1)).map((el) => (
          <Link
            to={{search: `${getParamsString(el)}`}}
            onClick={()=>{setCurrentPage(el)}}
            key={el}
            className={`pagination__page ${(el)==currentPage?'active':''}`}
          >
            {el}
          </Link>
        ))}
        {currentPage<count-2 && <p className='pagination__page pagination__page_dots'>. . .</p>}
        {currentPage<count+1 && <Link
          to={{search: `${getParamsString(count)}`}}
          onClick={()=>{setCurrentPage(count)}}
          key={'last-page'}
          className={`pagination__page ${(count)==currentPage?'active':''}`}
        >
          {count}
        </Link>}
      </>}
    </div>
  )
}

export default Component