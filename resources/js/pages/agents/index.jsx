import Header from '@layout/header'
import Footer from '@layout/footer'
import Section from '@layout/section'
import Record from '@components/lib/row'
import Copy from '@components/lib/copy'
import agents from '@data/agents.json'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { useNavigate } from "react-router-dom"
import './index.scss'
import SEO from '@layout/SEO'

function Page(){
  const { id } = useParams() 
  const navigate = useNavigate();
  const [data, setData] = useState({}) 
  useEffect(()=>{
    const _data = agents.filter(el=>{ return el.id == id })
    if(_data.length>0){
      setData(_data[0])
    } else { 
      navigate('/not-found')
    }
  }, [])

  return (
    <>
      <SEO
        title={`${data["name"]} - торговый агент Ventus Fresh`}
        description={`${data["name"]} - торговый агент Ventus Fresh. Контактный номер ${data["name"]}`}
        type={"website"}
        canonical={`https://ventus-fresh.ru/agent/${id}`}
      >
      </SEO>
      <Header></Header>
      <main>
        <Section id='agents' sectionClassName='agents'>
          <div className='agents__image'>
            <img src={data.image} alt="" />
          </div>
          <div className='agents__body'>
            <h5 className='agents__body__name'>{data.name}</h5>
            <div className='d-flex flex-column gap-5 h-100 justify-content-between'>
              <p className='agents__body__title'>Торговый агент Ventus Fresh.</p>
              <div className='d-flex flex-column gap-2'>
                {data.records && data.records.map((el, i)=>(
                  <div key={i} className='d-flex'>
                    <Record name={el.name} value={el.value}></Record>
                    <Copy text={el.value}></Copy>
                  </div>
                ))}
              </div>
              <a className='agents__body__phone my-button' href={`tel:${data.phone}`}>{data.phone_formatted}</a>
            </div>
          </div>
        </Section>
      </main>
      <Footer></Footer>
    </>
  )
}

export default Page