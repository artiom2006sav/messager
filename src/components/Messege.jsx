function Messege({ text, sender, time }) {
  let messegeClass;
  if (sender.includes('owner')) {
    messegeClass = "msg-enviada float-end";
  } else {
    messegeClass = "msg-recebida float-start";
  }
  let pinkText;
  if (sender.includes('pickme')) {
    pinkText = 'pink';
  }
  return (
    <>
      <div style={{backgroundColor: pinkText}} className={messegeClass + " p-3 m-2 rounded-3 position-relative"}>
        {text}
        <br />
        <small className="float-end text-muted">
          {time} <i className="mdi mdi-check-all status-ok"></i>{" "}
        </small>
        <span className="position-absolute top-50 start-103 translate-middle text-muted">
          <i className="mdi mdi-dots-vertical"></i>
        </span>
      </div>
      <span className="clearfix"></span>
    </>
  );
}

export default Messege;
