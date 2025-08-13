
import './App.css';
import Alert from './components/alert';
//import About from './components/About';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import React,{useState} from 'react'; 
// import {
//   BrowserRouter as Router,
 
//   Route,
//   Routes,
  
// } from "react-router-dom";

 function App() {
  const [mode, setMode] = useState('light'); // whether dark mode is enabled or not
  const [alert,setAlert]=useState(null);
  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  }
  const toggleMode=()=>{
    if(mode==='light'){
      setMode('dark');
      document.body.style.backgroundColor='black';
      showAlert("Dark mode has been enabled","success");
      document.title="TextUtils - Dark Mode";
    }
    else{
      setMode('light');
      document.body.style.backgroundColor='white';
      showAlert("Light mode has been enabled","success");
      document.title="TextUtils - Light Mode";
    }
    // console.log("toggle mode clicked");
  }

  return (
   <> 
 
{/* <Router> */}
  <Navbar title= "Textutils 2" about="About us" mode={mode} toggleMode={toggleMode}/> 
 <Alert alert={alert}/> 
 <div className="container my-3">   
  
  {/* <Textform showAlert={showAlert} heading="Enter the text to analyze below" />    */}
        {/* <Routes> */}
          {/* //<Route excat path="/about" element={<About />}/> */}
          {/* <Route exact path="/textform" element={<Textform showAlert={showAlert} heading="Enter the text to analyze below" />}/> */}
        {/* </Routes> */}
         <Textform showAlert={showAlert} heading="Enter the text to analyze below" />
</div> 
{/* </Router> */}
</>  
  );
}

export default App;
