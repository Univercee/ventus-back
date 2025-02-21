import Header from '@layout/header';
import Section from '@layout/section';
import ReactDOM from 'react-dom/client';
import Footer from '@layout/footer';
import React from 'react';

function Page(){
  return (
    <>
      <Header></Header>
      <main>
        <Section id="products" sectionClassName="products"> 
          <h1>products</h1>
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