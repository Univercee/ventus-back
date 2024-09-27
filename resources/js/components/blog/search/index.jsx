import { createSearchParams, useSearchParams } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import './index.scss';

function Component(){
  const [searchParams, setSearchParams] = useSearchParams()
  const inputRef = useRef(null)

  useEffect(()=>{
    if(!inputRef.current) return
    const debounceHandler = debounce(onChange, 500)
    inputRef.current.addEventListener('input', debounceHandler)
  }, [])

  function onChange(e){
    const value = e.target.value
    const search = createSearchParams(searchParams)
    value?search.set('search', value):search.delete('search')
    search.delete('page')
    setSearchParams(search)
  }

  function debounce(callee, timeoutMs) {
    return function perform(...args) {
      let previousCall = this.lastCall
  
      this.lastCall = Date.now()
  
      if (previousCall && this.lastCall - previousCall <= timeoutMs) {
        clearTimeout(this.lastCallTimer)
      }
  
      this.lastCallTimer = setTimeout(() => callee(...args), timeoutMs)
    }
  }

  return(
    <div className='search-row'>
      <input
        ref={inputRef}
        type="text"
        placeholder='Поиск'
        defaultValue={searchParams.get('search')}
        max={255}
      />
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill='rgba(134, 134, 149, 1)'><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>
    </div>
  )
}

export default Component