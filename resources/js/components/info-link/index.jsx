import { useRef } from "react"
import { useEffect } from "react"
import './index.scss'

function Component({text, imageSrc, id, isActive, setIsActive, isLast}){
  const ref = useRef(null)
  useEffect(()=>{
    if(!ref.current) return
    ref.current.addEventListener('mouseenter', enable)
    ref.current.addEventListener('touchstart', enable)
    ref.current.addEventListener('mouseleave', disable)
    window.addEventListener('touchstart', disable)

    return ()=>{
      if(!ref.current) return
      ref.current.addEventListener('mouseenter', enable)
      ref.current.addEventListener('touchstart', enable)
      ref.current.addEventListener('mouseleave', disable)
      window.addEventListener('touchstart', disable)
    }
  }, [])

  function enable(e){
    e.stopPropagation()
    setIsActive(id)
  }

  function disable(e){
    e.stopPropagation()
    setIsActive(null)
  }

  return(
    <>
      <span ref={ref} className="info-link">
        {text} <img src="images/preview/info.svg" className='slide1__info' alt="info" />{isLast?'. ':', '}
        {isActive && <img src={imageSrc} className="info-link__content ticket" alt="" />}
      </span>
    </>
  )
}

export default Component