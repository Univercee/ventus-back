import Form from "@pages/home/sections/form";

function FormModal({close, clientType=0, subject=0, color=0}) {


  return (
    <div className='mask mask_fixed no-scroll'>
      <div className="p-2 d-flex align-items-start justify-content-center h-100" style={{overflowY: 'scroll'}}>
        <div className="form-modal ticket position-relative" style={{maxHeight: 'max-content'}}>
          <div className='mask__close' style={{zIndex: 14}} onClick={close}>
            <img src="images/shared/xmark.svg" alt="Закрыть форму" />
          </div>
          <Form onSend={close} _clientType={clientType} _subject={subject} _color={color}></Form>
        </div>
      </div>
    </div>   
  );
}

export default FormModal;