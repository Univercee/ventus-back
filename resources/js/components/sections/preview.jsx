import Section from '@layout/section';
import Model from '@components/lib/3d'
import ScrollAnimation from '@components/lib/scroll-animation'
import Slide0 from '@components/slides/0'
import Slide1 from '@components/slides/1'
import { useEffect } from 'react';

const SLIDES = [Slide0, Slide1]
const SLIDE_HEIGHT = window.innerHeight*2.5
const CONTAINER_HEIGHT = SLIDES.length * SLIDE_HEIGHT
const SHOW_HEADER_BG_POSITION = CONTAINER_HEIGHT - window.innerHeight

function Preview({gltf, setShowHeaderBgPosition}) {
  useEffect(()=>{
    setShowHeaderBgPosition(SHOW_HEADER_BG_POSITION)
  }, [])

  return (
    <div style={{height: `${CONTAINER_HEIGHT}px`}}>
      <Section id="preview" sectionClassName="preview">
        <Model gltf={gltf} animationContainerHeight={CONTAINER_HEIGHT}></Model>
        <div className='preview__slider'>
          {SLIDES.map((slide, i)=>(
            <ScrollAnimation
              key={i}
              number={i}
              isFirst={i==0}
              isLast={i==SLIDES.length-1}
              Slide={slide}
              slideHeight={SLIDE_HEIGHT}
              gltf={gltf}
            ></ScrollAnimation>
          ))}
        </div>
      </Section>
    </div>
  );
}

export default Preview;