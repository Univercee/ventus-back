import './index.scss'

function Component(){

  return(
    <div className='news-preview'>
      <div className='skeleton skeleton_image'></div>
      <div className='news-preview__body w-100'>
        <div className='news-preview__body__header'>
          <div className='skeleton skeleton_title'></div>
          <div className='skeleton skeleton_news-categories'></div>
        </div>
        <div className='skeleton skeleton_text'></div>
      </div>
    </div>
  )
}

export default Component