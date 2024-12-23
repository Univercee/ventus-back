import { useEffect, useRef, useState } from 'react';
import './index.scss'

function calculateAnimationProgressNormal(scrollProgress){
  if(scrollProgress>1 || scrollProgress<0) return -1
  let _animationProgress = 0
  if(scrollProgress<.3) _animationProgress = scrollProgress
  else if(scrollProgress>=.3 && scrollProgress<=.7) _animationProgress = 1
  else _animationProgress = 1 - scrollProgress
  return _animationProgress
}

function calculateAnimationProgressFirst(scrollProgress){
  if(scrollProgress>1) return -1
  let _animationProgress = 0
  if(scrollProgress<.5) _animationProgress = 1
  else _animationProgress = 1 - scrollProgress
  return _animationProgress
}

function calculateAnimationProgressLast(scrollProgress){
  if(scrollProgress<0) return -1
  let _animationProgress = 0
  if(scrollProgress<.3) _animationProgress = scrollProgress/.3
  else if(scrollProgress>=.3 && scrollProgress<=.7) _animationProgress = 1
  else _animationProgress = 1
  return _animationProgress
}

function Component({number, isFirst = false, isLast = false, Slide, slideHeight, gltf}){
  const ref = useRef(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [animationProgress, setAnimationProgress] = useState(0)

  useEffect(()=>{
    if(!ref.current) return
    window.addEventListener('scroll', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(()=>{
    let calculateAnimationProgress = ()=>{return -1}
    if(isFirst) calculateAnimationProgress = calculateAnimationProgressFirst
    else if(isLast) calculateAnimationProgress = calculateAnimationProgressLast
    else calculateAnimationProgress = calculateAnimationProgressNormal
    setAnimationProgress(calculateAnimationProgress(scrollProgress))
  }, [scrollProgress])

  function onResize(){
    setAnimStart(number * window.innerHeight)
    setAnimLength(window.innerHeight)
  }

  function onScroll(){
    setScrollProgress(calculateScrollProgress())
  }
  
  function calculateScrollProgress(){
    return window.scrollY/slideHeight - number
  }

  return (
    <>
      <div ref={ref} className='position-relative'>
        {animationProgress>0 && <div style={{top: 0, height: 'calc(100lvh - 8rem)'}}>
          <Slide
            progress={animationProgress}
            gltf={gltf}
            slideHeight={slideHeight}
          ></Slide>
        </div>}
      </div>
    </>
  )
}

export default Component;