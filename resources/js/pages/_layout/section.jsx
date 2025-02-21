function Section({sectionClassName, id, children}){
  return (
    <section className={sectionClassName} id={id}>
      <div className={`${sectionClassName}__container container-md`}>
        <div className={`${sectionClassName}__wrapper`}>
          {children}
        </div>
      </div>
    </section>
  )
}

export default Section