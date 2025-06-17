import { useEffect, useState } from "react"
import Row from '@components/row'
import docs from '@data/docs.json'
import Navigation from "../../navigation"
import gsap from "gsap"

function Component({selectFirst=()=>{}, selectSecond=()=>{}}){
  const [showModal, setShowModal] = useState(false)

  function closeModal(){
    setShowModal(false)
  }

  function openModal(id){
    setShowModal(true)
    const container = document.getElementById('select-model-info')
    const target = document.getElementById(id)
    if(target) container.scrollTo({top: target.offsetTop-32, behavior: 'smooth'})
  }

  useEffect(()=>{
    gsap.to(`.mask`, { opacity: showModal?1:0, duration: .3,
      onStart: (el)=>{
        gsap.to(`.mask`, { display: 'initial' })
      },
      onComplete: (el)=>{
        gsap.to(`.mask`, { display: showModal?'initial':'none' })
      }
     })
    gsap.to(`.select-model-info`, { opacity: showModal?1:0, duration: .3,
      onStart: (el)=>{
        gsap.to(`.select-model-info`, { display: 'initial' })
      },
      onComplete: (el)=>{
        gsap.to(`.select-model-info`, { display: showModal?'initial':'none' })
      }
     })
  }, [showModal])

  return (
    <>
      <div className='bg-white shadow d-flex position-absolute' style={{zIndex: 110, borderRadius: '.5rem', marginBottom: '2rem', top: '15%'}}>
        <button className='action-btn' title='Характеристики' onClick={()=>{openModal('select-model-info-0')}}>Характеристики</button>
        <button className='action-btn' title='Описание' onClick={()=>{openModal('select-model-info-1')}}>Описание</button>
        <button className='action-btn' title='Документация' onClick={()=>{openModal('select-model-info-2')}}>Документация</button>
      </div>

      <div className="mask" onClick={closeModal}></div>
      <div className='select-model-info' id="select-model-info">
        <img src="images/shared/xmark.svg" className="mask__close" alt="Закрыть" onClick={closeModal}/>
        <div className="mb-5" id="select-model-info-0">
          <h3 className="mb-3">Характеристики</h3>
          <div className='d-flex flex-column gap-2 mb-2'>
            <Row name={"Воздухообмен (∆Р=10Па)"} value={"до 40м.куб/ч"}></Row>
            <Row name={"Индекс звукоизоляции"} value={"41дБ"}></Row>
            <Row name={"Габариты (мм)"} value={"25x20x400"}></Row>
            <Row name={"Тип установки"} value={"фрезеровочный"}></Row>
            <Row name={"Страна производства"} value={"Россия"}></Row>
          </div>
        </div>
        <div className="mb-5" id="select-model-info-1">
          <h3 className="mb-3">Описание</h3>
          <p>
            Lorem Ipsum - это текст-"рыба", часто используемый в печати и вэб-дизайне. Lorem Ipsum является стандартной "рыбой" для текстов на латинице с начала XVI века. В то время некий безымянный печатник создал большую коллекцию размеров и форм шрифтов, используя Lorem Ipsum для распечатки образцов. Lorem Ipsum не только успешно пережил без заметных изменений пять веков, но и перешагнул в электронный дизайн. Его популяризации в новое время послужили публикация листов Letraset с образцами Lorem Ipsum в 60-х годах и, в более недавнее время, программы электронной вёрстки типа Aldus PageMaker, в шаблонах которых используется Lorem Ipsum.
          </p>
        </div>
        <div id="select-model-info-2">
          <h3 className="mb-3">Документация</h3>
          <div className='d-flex flex-column gap-3'>
            {docs.map((el, i)=>(
              <div className='d-flex gap-1' key={i}>
                <img loading="lazy" style={{width: '25px', height: '27px'}} src="/images/shared/pdf_3997593.png" alt="pdf" />
                <a target="_blank" className='link align-self-end' href={el.link}>{el.name}</a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Navigation
        maxVal={1}
        onNextClick={selectSecond}
        onPrevClick={selectFirst}
        prevButton={{
          title: '',
          className:'btn-arrow btn-arrow-left',
          style: {top: 'calc(50% - 1.5rem)', left: '50px', position: 'absolute'},
          alt: 'Предыдущая модель'
        }}
        nextButton={{
          title: '',
          className:'btn-arrow btn-arrow-right',
          style: {top: 'calc(50% - 1.5rem)', right: '50px', position: 'absolute'},
          alt: 'Следующая модель'
        }}
      ></Navigation>
    </>
  )
}

export default Component