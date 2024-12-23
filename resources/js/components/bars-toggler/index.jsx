import './index.scss'

function BarsToggler({isOpen, toggle}){
  
  return(
    <div id="bars-toggler" className={isOpen?'open':''} onClick={toggle}>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>
  )
}

export default BarsToggler