import Header from '@layout/header'
import Footer from '@layout/footer'
import Section from '@layout/section'
import Record from '@components/lib/row'
import Copy from '@components/lib/copy'
import distributors from '@data/distributors.json'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { useNavigate } from "react-router-dom"
import './index.scss'
import SEO from '@layout/SEO'

function Distributors(){
  const { id } = useParams() 
  const navigate = useNavigate();
  const [data, setData] = useState({}) 
  useEffect(()=>{
    const _data = distributors.filter(el=>{ return el.id == id })
    if(_data.length>0){
      setData(_data[0])
    } else { 
      navigate('/not-found')
    }
  }, [])

  return (
    <>
      <SEO
        title={`VENTUS OK 400 - ${data["name"]}`}
        description={`${data["name"]} - официальный дистрибьютор Ventus Fresh в регионах: ${data["area"]}. Контактный номер ${data["phone"]}`}
        type={"website"}
        canonical={`https://ventus-fresh.ru/distributors/${id}`}
      >
      </SEO>
      <Header></Header>
      <main>
        <Section id='distributor' sectionClassName='distributor'>
          <div className='distributor__image'>
            <img src={data.image} alt="" />
          </div>
          <div className='distributor__body'>
            <h5 className='distributor__body__name'>{data.name}</h5>
            <div className='d-flex flex-column gap-5 h-100 justify-content-between'>
              <p className='distributor__body__title'>Официальный дистрибьютор Ventus Fresh.</p>
              <div className='d-flex flex-column gap-2'>
                {data.records && data.records.map((el, i)=>(
                  <div key={i} className='d-flex'>
                    <Record name={el.name} value={el.value}></Record>
                    <Copy text={el.value}></Copy>
                  </div>
                ))}
              </div>
              <a className='distributor__body__phone my-button' href={`tel:${data.phone}`}>{data.phone_formatted}</a>
            </div>
          </div>
        </Section>
      </main>
      <Footer></Footer>
    </>
  )
}

export default Distributors