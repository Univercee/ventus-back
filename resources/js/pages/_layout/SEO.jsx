// import { Helmet } from "react-helmet"

function SEO({title, description, type, canonical}){
  return(
    <div>
      { /* Standard metadata tags */ }
      <title>{title}</title>
      <meta name='description' content={description} />
      { /* End standard metadata tags */ }
      { /* Facebook tags */ }
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta rel="canonical" content={canonical}/>
      { /* End Facebook tags */ }
    </div>
  )
}

export default SEO