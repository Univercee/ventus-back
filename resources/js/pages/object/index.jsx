import Header from '@layout/header'
import Footer from '@layout/footer'
import Section from '@layout/section'
import objects from '@data/objects.json'
import './index.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useEffect, useState } from 'react'
import { faBox, faBuilding, faLocationDot } from '@fortawesome/free-solid-svg-icons'
import ReactDOM from 'react-dom/client';

const splitPath = window.location.pathname.split('/')


function Page(){
  const [data, setData] = useState({}) 
  useEffect(()=>{
    const id = splitPath[splitPath.length-1]
    const _data = objects.filter(el=>{ return el.id == id })
    if(_data.length>0){
      setData(_data[0])
    }
  }, [])

  return (
    <>
      <Header></Header>
      <main>
        <Section id="object" sectionClassName="object">
          <a href={'/objects'} className='link link_light mb-3'>← К списку объектов</a>
          <div className='d-flex flex-wrap gap-3'>
            <div className="object-card">
              <img className="object-card__image" src={`${window.location.origin}/${data.image}`} alt={data.address} />
            </div>
            <div className='d-flex flex-column object-card__body'>
              <h5 className="object-card__title">{data.name}</h5>
              <p className='object-card__year'>{data.year}</p>
              <div className='object-card__body__text'>
                <div className='d-flex'>
                  <div style={{minWidth: '24px', marginTop: '-1px'}}><FontAwesomeIcon icon={faLocationDot} className='align-self-baseline'/> </div>
                  <p className='d-inline'>{data.city}, {data.address}</p>
                </div>
                <div className='d-flex'>
                  <div style={{minWidth: '24px', marginTop: '-1px'}}><FontAwesomeIcon icon={faBuilding} className='align-self-baseline'/> </div>
                  <p className='d-inline'>{data.stage===0?'Объект строится':'Объект сдан'}</p>
                </div>
                {data.amount && <div className='d-flex'>
                  <div style={{minWidth: '24px', marginTop: '-1px'}}><FontAwesomeIcon icon={faBox} className='align-self-baseline'/> </div>
                  <p className='d-inline'>Установлено клапанов: {data.amount}</p>
                </div>} 
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer></Footer>
    </>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Page></Page>
);

export default Page