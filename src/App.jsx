import './bootstrap.min.css';
import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify'; 
  import 'react-toastify/dist/ReactToastify.css';


import Landing from './pages/Landing';
import Home from './pages/Home';
import History from './pages/History';
import Header from './components/Header';
import Footer from './components/Footer';



function App() {
  return (
    <>
    
    {/* toast */}
    <ToastContainer
position="top-right"
autoClose={5000}
theme="colored"

/>
    <Header/>
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/home" element={<Home />} />
      <Route path="/history" element={<History />} />
      </Routes>
      <Footer/>
    <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
