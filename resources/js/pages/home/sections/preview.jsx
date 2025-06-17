import Section from '@layout/section';
import CScene from '@pages/home/3d';
function Preview() {

  // useEffect(()=>{
  //   let script1 = document.createElement('script');
  //   let script2 = document.createElement('script');
  //   script1.src = '/build/js/three.chunk.js';
  //   script2.src = '/build/js/model.js';
  //   document.head.appendChild(script1);
  //   document.head.appendChild(script2);
  // })

  return (
    <div>
      <Section id="preview" sectionClassName="preview" className="d-flex">
        <CScene></CScene>
      </Section>
    </div>
  );
}

export default Preview;