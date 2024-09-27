import { useEffect, useRef, useState } from "react"

function Section({sectionClassName, sectionClassNameVariation="", id, children}){
  const ref = useRef()
  const [onScreen, setOnScreen] = useState(false) 
  const [animated, setAnimated] = useState(false) 

  useEffect(()=>{
    setVisibility()
    window.addEventListener('scroll', setVisibility)
    return ()=>{
      window.removeEventListener('scroll', setVisibility)
    }
  }, [])

  useEffect(()=>{
    if(onScreen){
      setAnimated(true)
      // window.location.href = `#${id}`
    }
  }, [onScreen])

  function setVisibility(){
    if(animated) return
    setOnScreen(getVisibility())
  }

  function getVisibility() {
    if(!ref.current) return false
    const rect = ref.current.getBoundingClientRect();
    const height = rect.top - rect.bottom
    const viewHeight = Math.max(document.documentElement.clientHeight, window.innerHeight);
    return !(rect.bottom+height/3 < 0 || rect.top-height/3 - viewHeight >= 0);
  }

  return (
    <section className={`${sectionClassName} ${sectionClassNameVariation} ${animated?'animated':''}`} ref={ref} id={id}>
      <div className={`${sectionClassName}__container container-md`}>
        <div className={`${sectionClassName}__wrapper`}>
          {children}
        </div>
      </div>
    </section>
  )
}

export default Section