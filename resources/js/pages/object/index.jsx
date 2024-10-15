import Header from '@layout/header'
import Footer from '@layout/footer'
import Section from '@layout/section'
import objects from '@data/objects.json'
import './index.scss'
import SetTitle from '@components/lib/setTitle'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useEffect, useState } from 'react'
import { faBox, faBuilding, faLocationDot } from '@fortawesome/free-solid-svg-icons'

function Page(){
  const { id } = useParams() 
  const navigate = useNavigate();
  const [data, setData] = useState({}) 
  useEffect(()=>{
    const _data = objects.filter(el=>{ return el.id == id })
    if(_data.length>0){
      setData(_data[0])
      document.title = _data[0].name
    } else { 
      navigate('/not-found')
    }
  }, [])

  return (
    <>
      <SetTitle title={`${data.name} | VENTUS OK 400`}></SetTitle>
      <Header></Header>
      <main>
        <Section id="object" sectionClassName="object">
          <Link to={'/objects'} className='news__link'>← К списку объектов</Link>
          <div className='d-flex flex-wrap gap-3'>
            <div className="object-card">
              <img className="object-card__image" src={`${import.meta.env.VITE_APP_URL}/${data.image}`} alt={data.address} />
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
                <div className='d-flex'>
                  <div style={{minWidth: '24px', marginTop: '-1px'}}><FontAwesomeIcon icon={faBox} className='align-self-baseline'/> </div>
                  <p className='d-inline'>Установлено клапанов: {data.amount}</p>
                </div>  
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer></Footer>
    </>
  )
}

export default Page