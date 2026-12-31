import React , {useState} from 'react'

export default function TextForm(props) {
    const [text,setText] = useState(" ");
    
    const handleOnClick = () =>{
      console.log("UpperCasse wass clicked" + text);
      let newText = text.toUpperCase();
      setText(newText);
      props.showAlert("Converted to uppercase","success");
    }
    const handleLoClick  = () =>{
      let newText = text.toLowerCase();
      setText(newText);
      props.showAlert("Converted to lowercase","success");
    }
    const handleClearClick = () =>{
      setText("");  
      props.showAlert("Text cleared","success");
    }
    const handleRevClick = () =>{
      let newText = text.split("").reverse().join("");
      setText(newText);
      props.showAlert("Text reversed","success");
    }
    const handleZigZagClick = () =>{
      let newText = "";

      for(let i = 0 ; i < text.length ; i++){
        if(i%2===0){
          newText += text[i].toUpperCase();
        }
        else{
          newText += text[i].toLowerCase();
        }
      }
      setText(newText);
      props.showAlert("Zigzagged Text","success");
    }
    const handleOnChange = (event) =>{
      console.log("On Change");
      setText(event.target.value);
    }    

    let words = text.split(" ").filter((word) => word !== "").length;

    return (
    <div className="container" style={{color: props.mode === 'dark' ? 'white' : 'black'}}>
         <h1>{props.heading}</h1>
         <div className="mb-3">
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          style={{
          backgroundColor: props.mode === 'dark' ? 'grey' : 'white',
          color: props.mode === 'dark' ? 'white' : 'black'
          }}
          id="myBox"
          rows="8">
        </textarea>
         </div>
         <div>
         <button className="btn btn-primary mx-1" onClick={handleOnClick}>
            ConvertToUppercase
         </button>
         <button className="btn btn-primary mx-1" onClick={handleLoClick}>
            ConvertToLowercase
         </button>
         <button className="btn btn-primary mx-1" onClick={handleRevClick}>
            ReverseText
         </button>
         <button className='btn btn-primary mx-1' onClick={handleZigZagClick}>
            ZigZagCharacters
         </button>
          <button className="btn btn-primary mx-1" onClick={handleClearClick}>
            ClearText
         </button>
         
        </div>
        <div className="container my-3">
          <h1>YOUR TEXT SUMMARY</h1>
          <p> {words} words and {text.length} characters</p>
          <p>It will take about {0.008 * text.split(" ").length} minutes to read </p>
          <h2>PREVIEW</h2>
          <p>{text.length>0 ?text:"Enter something in the box"}</p>
        </div>
    </div>
  
  )
}
