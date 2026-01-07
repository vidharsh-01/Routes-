import { BrowserRouter, Form, Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import FormPage from './pages/Form';
import Counter from './pages/Counter';
import Toggle from './pages/Toggle';

import { Outlet } from 'react-router-dom'


function App() {
  return (
  <BrowserRouter>
    {/* Navigation Bar*/}
    <nav>
      <Link to='/'>Home</Link>              |{" "}
      <Link to='/counter'>Counter</Link>              |{" "}
      <Link to='/toggle'>Toggle</Link>                         |{" "}
      <Link to='/form'>Form</Link>


    </nav>
    <div style={{ marginTop: "40px" }}>
  <Outlet />
</div>
    {/*Main Router*/}
     <Routes>
      <Route path='/' element={<Home />} />
      {/*About Route Page*/}
      <Route path='/counter' element={<Counter/>} />
      <Route path='toggle' element={<Toggle />} />
      <Route path='form' element={<FormPage />} />
      </Routes>
    </BrowserRouter>
    
  );
}

export default App;
