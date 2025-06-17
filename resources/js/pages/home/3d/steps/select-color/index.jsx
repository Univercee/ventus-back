import ColorPicker from "@components/color-picker"
import { useEffect, useState } from "react"
import Navigation from "../../navigation"
import gsap from "gsap"

function Component({setColors=()=>{}}){
  const [color1, setColor1] = useState('#ffffff')
  const [color2, setColor2] = useState('#ffffff')
  const [sliderIndex, setSliderIndex] = useState(0)

  useEffect(()=>{
    toggleSlider(0)
  }, [])

  useEffect(()=>{
    setColors(color1, color2)
  }, [color1, color2])

  function toggleSlider(index){
    gsap.to('.step-1-0', {opacity: index===0?1:0, zIndex: index===0?20:0})
    gsap.to('.step-1-1', {opacity: index===1?1:0, zIndex: index===1?20:0})
  } 

  return (
    <div style={{width: '300px', position: 'absolute', left: '14rem', top: '15rem'}}>
      <div className="position-relative">
        <Navigation
          maxVal={1}
          minVal={0}
          onPrevClick={()=>{toggleSlider(0)}}
          onNextClick={()=>{toggleSlider(1)}}
          setCurrentIndex={setSliderIndex}
          wrapperStyle={{width: '100%', display: 'flex', justifyContent: 'space-between'}}
          prevButton={{
            title: '',
            className:'btn-arrow btn-arrow-left',
            style: {width: '3rem', height: '3rem'},
            alt: 'Цвет клапана'
          }}
          nextButton={{
            title: '',
            className:'btn-arrow btn-arrow-right',
            style: {width: '3rem', height: '3rem'},
            alt: 'Цвет козырька'
          }}
        ></Navigation>
        <div className="step-1-0 position-absolute d-flex flex-column align-items-center" style={{width: '100%'}}>
          <p className="select-color__title">Цвет клапана</p>
          <ColorPicker setColor={setColor1} color={color1}></ColorPicker>
        </div>
        <div className="step-1-1 position-absolute d-flex flex-column align-items-center" style={{width: '100%'}}>
          <p className="select-color__title">Цвет козырька</p>
          <ColorPicker setColor={setColor2} color={color2}></ColorPicker>
        </div>
      </div>
    </div>
  )
}

export default Component