import { useRef } from "react"
import { useEffect } from "react"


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
      ref.current.removeEventListener('mouseenter', enable)
      ref.current.removeEventListener('touchstart', enable)
      ref.current.removeEventListener('mouseleave', disable)
      window.removeEventListener('touchstart', disable)
    }
  }, [])

  function enable(e){
    if(!ref.current) return
    e.stopPropagation()
    // if(window.innerWidth<768) document.getElementById('info-link-image').src = imageSrc
    setIsActive(id)
  }

  function disable(e){
    if(!ref.current) return
    e.stopPropagation()
    // if(window.innerWidth<768) document.getElementById('info-link-image').src = ''
    setIsActive(null)
  }

  return(
    <>
      <span ref={ref} className="info-link">
        {text} <img src="images/shared/info.svg" className='slide1__info' alt="info" />{isLast?'. ':', '}
        {window.innerWidth>768 && isActive && <img src={imageSrc} className="info-link__content ticket" alt="" />}
      </span>
    </>
  )
}

export default Component