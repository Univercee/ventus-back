import Section from '@layout/section'
import Header from '@layout/header';
import Footer from '@layout/footer';
import './index.scss'


function Page() {
  const titles = [
    "Почему люди выбирают Ventus OK 400?",
    "Как работает Ventus OK 400?",
    "О клапане Ventus OK 400",
    "Установка приточного клапана VENTUS OK 400 в домашних условиях"
  ]

  return (
  <>
    <Header></Header>
    <main>
      <Section id="videos" sectionClassName="videos">
        <h2>Наши видео</h2>
        <div className='videos__row'>
          <div className='videos__item'>
            <h5 className='text-center mt-5' style={{height: '60px'}}>{titles[0]}</h5>
            <div style={{aspectRatio: '16/9', width: '90%'}}>
            <iframe width="100%" height="100%" loading='lazy' title='Почему люди выбирают Ventus OK 400?' src="https://rutube.ru/play/embed/82548ab02ebb00cb314dcb11d514088d/" allow="clipboard-write; autoplay" allowFullScreen></iframe>
            </div>
          </div>
          <div className='videos__item'>
            <h5 className='text-center mt-5' style={{height: '60px'}}>{titles[1]}</h5>
            <div style={{aspectRatio: '16/9', width: '90%'}}>
              <iframe width="100%" height="100%" loading='lazy' title='Как работает Ventus OK 400?' src="https://rutube.ru/play/embed/b54f0b7ab3a60a0b59db7990e11285ef/" allow="clipboard-write; autoplay" allowFullScreen></iframe>
            </div>
          </div>
          <div className='videos__item'>
            <h5 className='text-center mt-5' style={{height: '60px'}}>{titles[2]}</h5>
            <div style={{aspectRatio: '16/9', width: '90%'}}>
              <iframe width="100%" height="100%" loading='lazy' title='О клапане Ventus OK 400' src="https://rutube.ru/play/embed/dc0d017e8c2a18f2d9e6330ee8df3edb/" allow="clipboard-write; autoplay" allowFullScreen></iframe>
            </div>
          </div>
          <div className='videos__item'>
            <h5 className='text-center mt-5' style={{height: '60px'}}>{titles[3]}</h5>
            <div style={{aspectRatio: '16/9', width: '90%'}}>
              <iframe width="100%" height="100%" loading='lazy' title='Установка приточного клапана VENTUS OK 400 в домашних условиях' src="https://rutube.ru/play/embed/81814fec2002f5217bf6564508130ef7/" allow="clipboard-write; autoplay" allowFullScreen></iframe>
            </div>
          </div>
        </div>
      </Section>
    </main>
    <Footer></Footer>
  </>
  );
}

export default Page