function Card({img, title, text, animationDelay=0, className=''}){
  return (
    <div className={`my-card ticket align-items-center ${className}`} style={{width: '18rem', padding: 0, '--delay': `${animationDelay}s`}}>
      <div className="my-card__img">
        <img loading="lazy" src={img} alt="" />
      </div>
      <h5 className="my-card__title">{title}</h5>
      <div className="my-card__text">
        <p className="text-center">{text}</p>
      </div>
    </div>
  )
}

export default Card;