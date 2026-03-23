// import logo from './logo.svg';
import 'bootstrap/dist/css/bootstrap.css'

import 'bootstrap/dist/js/bootstrap.js'
import './App.css';
import { BrowserRouter as Router, Link, Route, Routes } from 'react-router-dom';
import Signup from './components/Signup';
import AddProduct from './components/AddProduct';
import MakePayment from './components/MakePayment';
import GetProducts from './components/GetProducts';
import Signin from './components/Signin';
import NotFound from './components/NotFound';

function App() {
  return (
    <Router>
      <div className="App">
      <header className="App-header">
        <h1>Gaulden Ventures.</h1>
      </header>
      <Link to={'/'} className='nav_link'>Get Products</Link>
      <Link to={'signup'} className='nav_link'>Signup</Link>
      <Link to={'signin'} className='nav_link'>Signin</Link>
      <Link to={'addproduct'} className='nav_link'>AddProduct</Link>

      </div>
      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/addproduct' element={<AddProduct/>}/>
        <Route path='/makepayment' element={<MakePayment/>}/>
        <Route path='/' element={<GetProducts/>}/>

        <Route path='/' element={<NotFound/>}/>

      </Routes>    
    </Router>
  );
}

export default App;
