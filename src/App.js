import logo from './logo.svg';
import './App.css';
import Learnm from './component/learn';
import './component/crudestyle.css'

import { BrowserRouter,Route,Routes } from 'react-router-dom';
import AddUser from './component/AddUser';



function App() {
  return (
    <div className="App">
    
     
     <BrowserRouter>
     <Routes>
<Route exact path="/" element={<Learnm/>}/>
<Route exact path="/AddUser" element={<AddUser/>}/>

     </Routes>
     </BrowserRouter>
    </div>
  );
}

export default App;
