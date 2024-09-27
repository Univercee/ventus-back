import './index.scss'

function Record({name, value}){
  return (
    <div className='record'>
      <p className='record__name'>{name}</p>
      <div className='record__separator'></div>
      <p className='record__value'>{value}</p>
    </div>
  )
}

export default Record;