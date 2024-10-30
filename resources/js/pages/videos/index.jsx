import Section from '@layout/section'
import Header from '@layout/header'
import Footer from '@layout/footer'
import stories from '@data/mediaStories.json'
import videos from '@data/mediaVideos.json'
import './index.scss'
import ReactDOM from 'react-dom/client';


function Page() {
  return (
  <>
    <Header></Header>
    <main>
      <Section id="videos" sectionClassName="videos">
        <div>
          <h2>Наши видео</h2>
          <div className='videos__row videos__row_large'>
            {videos.map((el,i)=>(
              <div key={el.id} className='videos__item'>
                <div style={{aspectRatio: '16/9'}}>
                  <iframe width="100%" height="100%" loading='lazy' title={el.title} src={el.src} allow="clipboard-write; autoplay" allowFullScreen></iframe>
                </div>
                <h5 className='videos__item__title'>{el.title}</h5>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2>Нас рекомендуют блогеры</h2>
          <div className='videos__row'>
            {stories.map((el, i)=>(
              <div key={el.id} className='videos__item'>
                <div className='videos__item__outer'>
                  <video controls preload="auto" style={{aspectRatio: el.aspectRatio}}>
                    <source src={el.srcMp4+'#t=0.001'}  type="video/mp4"/>
                    <source src={el.srcWebm+'#t=0.001'}  type="video/webm"/>
                  </video>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </main>
    <Footer></Footer>
  </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Page></Page>
);

export default Page