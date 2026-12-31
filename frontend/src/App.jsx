import {Routes, Route} from 'react-router-dom';
import Navbar from "./component/Navbar";
import Home from "./pages/Home";
import Contact from "./component/Contact";
import Projects from './pages/Projects';
import Admin from './pages/Admin';

function App() {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path='/' element = {<Home />} />
      <Route path='/contact' element = {<Contact />} />
      <Route path='/projects' element = {<Projects />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
    </>
  );
}

export default App;