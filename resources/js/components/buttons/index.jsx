export function ShadowButton({text="Button"}){
  return(
    <div className="animated-button-wrapper">
      <a className="animated-button" href="" target="_blank">
        <div className="button position-relative">
          <div className="element">
              <p>{text}</p>
          </div>
        </div>
      </a>
    </div>
  )
}

export function FlipButton({frontText="front", backText="back", onClick=()=>{}, href}) {
  return(
    <a 
      onClick={onClick}
      href={href}
      className="btn-flip"
      data-back={backText}
      data-front={frontText}
    ></a>
  )
}