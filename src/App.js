import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Paaage from './categor/Paaage';
import Cateview from './categor/categorview/Cateview';
import Cedit from './categor/categorview/Cedit';


function App() {
  return (
    <>

    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Paaage/>}/>
      <Route path='/c' element={<Cateview/>}/>
      <Route path='/ce' element={<Cedit/>}/>

       
    </Routes>
    </BrowserRouter>
    
    </>
  );
}

export default App;
