import React,{useState} from 'react'  

export default function Textbox(props) {
  const [index, setText] = useState("Enter text here");

  const handelUppercase =() => {
    console.log("Upper case was clicked")
    setText(index.toUpperCase());
    props.showAlert("Converted to Uppercase","success");
  }

    const handelLowercase =() => {
    console.log("Upper case was clicked")
    setText(index.toLowerCase());
    props.showAlert("Converted to Lowercase","success");
  }

  const handelOnChange = (event) => {
    console.log("On Change"+index);
    setText(event.target.value);
     
  }
  return (
    <>
    <div>
      <div className="mb-3">
        <h1>{props.heading} </h1>
  
  <textarea className="form-control" value={index} onChange={handelOnChange} id="myBox" rows="8"></textarea>
</div>
<button className="MyNewButton mx-3" onClick={handelUppercase}> Convert To Uppercase</button>
<button className=" MyNewButton 2" onClick={handelLowercase}> Convert to Lowercase</button>
    </div>
    <div className="container2 my-3">
      <h2>Text summary</h2>
      <p>Ur text has {index.split(" ").length-1} words and {index.length} characters </p>
      <p> {(index.split(" ").length-1)*0.008} minutes read</p>
      <h2>Preview</h2>
      <p> {index}</p>
    </div>
    </>
  )
}
