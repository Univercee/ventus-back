

const COLORS = [
  '#3572EF',
  '#006494',
  '#ffffff',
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

function ColorPicker({setColor=()=>{}, color}){
  return (
    <div className='color-picker d-flex flex-wrap w-100' style={{gap: '4%'}}>
      {COLORS.map((el, i)=>(
        <div 
          key={i}
          className={`color-picker__item mb-2 ${color==el?'active':''}`}
          style={{background: el}}
          onClick={()=>{setColor(el)}}
          >
        </div>
      ))}
    </div>
  )
}

export default ColorPicker