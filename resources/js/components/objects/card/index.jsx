import './index.scss'

function Component({image, address, year}) {
  return(
    <div className="object-card">
      <img className="object-card__image" src={image} alt={address} />
      <p className='object-card__year'>{year}</p>
      <h5 className="object-card__title">{address}</h5>
    </div>
  )
}


export default Component