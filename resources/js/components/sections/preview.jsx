import Section from '@layout/section';
import Model from '@components/lib/3d'
import ScrollAnimation from '@components/lib/scroll-animation'
import Slide0 from '@components/slides/0'
import Slide1 from '@components/slides/1'
import { useEffect, useState } from 'react';

const SLIDES = [Slide0, Slide1]
const SLIDE_HEIGHT = window.innerHeight*2.5
const CONTAINER_HEIGHT = SLIDES.length * SLIDE_HEIGHT
const SHOW_HEADER_BG_POSITION = CONTAINER_HEIGHT - window.innerHeight

// left: 37, up: 38, right: 39, down: 40,
// spacebar: 32, pageup: 33, pagedown: 34, end: 35, home: 36
var keys = {37: 1, 38: 1, 39: 1, 40: 1};

function preventDefault(e) {
  e.preventDefault();
}

function preventDefaultForScrollKeys(e) {
  if (keys[e.keyCode]) {
    preventDefault(e);
    return false;
  }
}

// modern Chrome requires { passive: false } when adding event
var supportsPassive = false;
try {
  window.addEventListener("test", null, Object.defineProperty({}, 'passive', {
    get: function () { supportsPassive = true; } 
  }));
} catch(e) {}

var wheelOpt = supportsPassive ? { passive: false } : false;
var wheelEvent = 'onwheel' in document.createElement('div') ? 'wheel' : 'mousewheel';

// call this to Disable
function disableScroll() {
  window.addEventListener('DOMMouseScroll', preventDefault, false); // older FF
  window.addEventListener(wheelEvent, preventDefault, wheelOpt); // modern desktop
  window.addEventListener('touchmove', preventDefault, wheelOpt); // mobile
  window.addEventListener('keydown', preventDefaultForScrollKeys, false);
}

// call this to Enable
function enableScroll() {
  window.removeEventListener('DOMMouseScroll', preventDefault, false);
  window.removeEventListener(wheelEvent, preventDefault, wheelOpt); 
  window.removeEventListener('touchmove', preventDefault, wheelOpt);
  window.removeEventListener('keydown', preventDefaultForScrollKeys, false);
}

function Preview({gltf, setShowHeaderBgPosition}) {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(()=>{
    setShowHeaderBgPosition(SHOW_HEADER_BG_POSITION)
    if(window.scrollY > 0) window.scrollTo(0,0)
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
              enableScroll={enableScroll}
              disableScroll={disableScroll}
            ></ScrollAnimation>
          ))}
        </div>
      </Section>
    </div>
  );
}

export default Preview;