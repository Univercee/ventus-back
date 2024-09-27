function Modal({className, animationDelay=0, children}){
  return (
    <div className={`my-card ticket shadow ${className?className:''}`} style={{'--delay': `${animationDelay}s`}}>
      {children}
    </div>
  )
}

export default Modal;