import './index.scss'

function Record({name, value, className=''}){
  return (
    <div className={`record ${className}`}>
      <p className='record__name'>{name}</p>
      <div className='record__separator'></div>
      <p className='record__value'>{value}</p>
    </div>
  )
}

export default Record;