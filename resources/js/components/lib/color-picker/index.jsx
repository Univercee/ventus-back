import './index.scss'

const COLORS = [
  '#3572EF',
  '#006494',
  '#EEEEEE',
  '#293241',
  '#00b4d8',
  '#6ECFF6',
  '#9a031e',
  '#e63946',
  '#f4a261',
  '#588157',
  '#a3b18a',
  '#354f52'
]

function ColorPicker({color, setColor}){
  function onColorClick(color){
    setColor(color)
  }
  return (
    <div className='color-picker d-flex flex-wrap w-100' style={{gap: '4%'}}>
      {COLORS.map((el, i)=>(
        <div 
          key={i}
          onClick={()=>{onColorClick(el)}}
          className={`color-picker__item mb-2`}
          style={{background: el}}>
        </div>
      ))}
      {/* <TwitterPicker onChangeComplete={handleChangeComplete}></TwitterPicker> */}
    </div>
  )
}

export default ColorPicker