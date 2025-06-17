import { useEffect, useState } from "react"
import { useReducer } from 'react';

function reducer(state, action) {
  if (action.type === 'NEXT_SLIDE') {
    return {
      currentIndex: Math.min(state.currentIndex + 1, action.payload.max)
    };
  }
  else if (action.type === 'PREV_SLIDE') {
    return {
      currentIndex: Math.max(state.currentIndex - 1, action.payload.min)
    };
  }
  else if (action.type === 'SET_FIRST') {
    return {
      currentIndex: Math.min(0, action.payload.max)
    };
  }
  else if (action.type === 'SET_NEGATIVE') {
    return {
      currentIndex: Math.max(-1, action.payload.min)
    };
  }
  throw Error('Unknown action.');
}

function Navigation({
    onNextClick=()=>{},
    onPrevClick=()=>{},
    minVal=0,
    maxVal=1,
    setCurrentIndex=()=>{},
    prevButton,
    nextButton,
    wrapperClassname,
    wrapperStyle,
    events = []
  }){
  const [state, dispatch] = useReducer(reducer, { currentIndex: 0 });
  const [nextButtonDisabled, setNextButtonDisabled] = useState(false)

    useEffect(()=>{      
      if(events.includes('initCatalogue')){
        window.addEventListener('initCatalogue', ()=>{
          dispatch({type: 'SET_FIRST', payload: {min: minVal, max: maxVal}})
        })
      }
      if(events.includes('enableNext')){
        window.addEventListener('enableNext', ()=>{ 
          setNextButtonDisabled(false)
        })
      }
      if(events.includes('disableNext')){
        window.addEventListener('disableNext', ()=>{ 
          setNextButtonDisabled(true)
        })
      }
      if(events.includes('initPreview')){
        window.addEventListener('initPreview', ()=>{
          dispatch({type: 'SET_NEGATIVE', payload: {min: minVal, max: maxVal}})
        })
      }
    }, [])

  useEffect(()=>{
    setCurrentIndex(state.currentIndex) 
  }, [state])

  function next(){
    dispatch({type: 'NEXT_SLIDE', payload: {min: minVal, max: maxVal}})
    onNextClick(Math.min(state.currentIndex + 1, maxVal))
  }
  
  function prev(){
    dispatch({type: 'PREV_SLIDE', payload: {min: minVal, max: maxVal}})
    onPrevClick(Math.max(state.currentIndex - 1, minVal))
  }

  function isLast(){
    return state.currentIndex == maxVal
  }

  function isFirst(){
    return state.currentIndex == minVal
  }

  return (
    <div className={wrapperClassname} style={{zIndex: '15', ...wrapperStyle}}>
      <button
        onClick={prev}
        className={prevButton.className}
        style={{...prevButton.style, opacity: isFirst()?.5:1, pointerEvents: isFirst()?'none':'auto'}}
        title={prevButton.alt}
      >
        {prevButton.title}
      </button>

      <button
        onClick={next}
        className={nextButton.className}
        style={{...nextButton.style, opacity: isLast()||nextButtonDisabled?.5:1, pointerEvents: isLast()||nextButtonDisabled?'none':'auto'}}
        title={nextButton.alt}
      >
        {nextButton.title}
      </button>
    </div>
  )
}

export default Navigation