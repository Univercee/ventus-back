import { Link } from 'react-router-dom'
import './index.scss'

function Component({data}) {
  return(
    <Link to={`/objects/${data.id}`} className="object-card">
      <img className="object-card__image" src={`${import.meta.env.VITE_APP_URL}/${data.image}`} alt={data.address} />
      <p className='object-card__year'>{data.city}, {data.year}</p>
      <h5 className="object-card__title link">{data.name}</h5>
    </Link>
  )
}


export default Component