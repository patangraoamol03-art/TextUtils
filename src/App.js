
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
function App() {
  return (
    <>
       <Navbar title = "TextUtils" about = "about" />
    <div className="container my-3">
       <TextForm heading = "Enter the text you want to analyze" />
    </div>
   
    </>
  );
}

export default App;
