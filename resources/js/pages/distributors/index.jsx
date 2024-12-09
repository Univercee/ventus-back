import Header from '@layout/header'
import Footer from '@layout/footer'
import Section from '@layout/section'
import Record from '@components/lib/row'
import Copy from '@components/lib/copy'
import distributors from '@data/distributors.json'
import { useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client';
import './index.scss'

const splitPath = window.location.pathname.split('/')
const id = splitPath[splitPath.length-1]

function Page(){
  const [data, setData] = useState({}) 
  useEffect(()=>{
    const _data = distributors.filter(el=>{ return el.id == id })
    if(_data.length>0){
      setData(_data[0])
      document.title = _data[0].name
    }
  }, [])

  return (
    <>
      <Header></Header>
      <main>
        <Section id='distributor' sectionClassName='distributor'>
          <div className='section-content gap-5 mt-4 d-flex w-100'>
            <div className='distributor__image'>
              <img src={data.image} alt={data["name"]} />
            </div>
            <div className='distributor__body shadow p-5'>
              <h5 className='distributor__body__name shadow'>{data.name}</h5>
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