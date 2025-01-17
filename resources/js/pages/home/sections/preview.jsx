import Section from '@layout/section';
import ScrollAnimation from '@components/scroll-animation'
import Slide0 from '@pages/home/slides/0'
import Slide1 from '@pages/home/slides/1'
import { useEffect, useState } from 'react';

const SLIDES = [Slide0, Slide1]
const SLIDE_LENGTH = 2.5

function Preview({setShowHeaderBgPosition}) {
  const [slideHeight, setSlideHeight] = useState(window.innerHeight)
  const [isMobile, setIsMobile] = useState()

  useEffect(()=>{
    onResize()
    setShowHeaderBgPosition(slideHeight*SLIDE_LENGTH*SLIDES.length - window.innerHeight)
    window.scrollTo({behavior: 'instant', left: 0, top: 0})
    window.addEventListener('resize', onResize)
    return ()=>{
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(()=>{
    let script1 = document.createElement('script');
    let script2 = document.createElement('script');
    script1.src = '/build/js/three.chunk.js';
    script2.src = '/build/js/model.js';
    document.head.appendChild(script1);
    document.head.appendChild(script2);
  })

  function onResize(){
    setIsMobile(window.innerWidth < 768)
    setSlideHeight(window.innerHeight*SLIDE_LENGTH)
    setShowHeaderBgPosition(window.innerHeight*SLIDE_LENGTH*SLIDES.length - window.innerHeight)
  }

  return (
    <div style={{height: `${SLIDE_LENGTH*SLIDES.length*100}vh`}}>
      <Section id="preview" sectionClassName="preview">
        <div className='w-100' id='model-container'>{/* model renders here */}</div> 
        <div className='preview__slider'>
          {SLIDES.map((slide, i)=>(
            <ScrollAnimation
              key={i}
              isMobile={isMobile}
              number={i}
              isFirst={i==0}
              isLast={i==SLIDES.length-1}
              Slide={slide}
              slideHeight={slideHeight}
            ></ScrollAnimation>
          ))}
        </div>
      </Section>
    </div>
  );
}

export default Preview;