import './index.scss'

function Component({data}) {
  return(
    <div className="object-card">
      <img className="object-card__image" src={data.image} alt={data.address} />
      <p className='object-card__year'>{data.city}, {data.year}</p>
      <h5 className="object-card__title">{data.name}</h5>
    </div>
  )
}


export default Component