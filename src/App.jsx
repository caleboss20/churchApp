
import './index.css';
import { Routes,Route } from 'react-router-dom';
import WelcomePage from './WelcomePage';
import CreateSession from './Session';
import NormalService from './Normalservice';
import JointService from './JointService';
import Attendance from './Attendance';

function App() {

 return(
  <div className='w-full h-screen '>
  <Routes>
    <Route
     path="/" element={<WelcomePage />} />
      <Route path="/session" element={<CreateSession />} />
       <Route path="/normal" element={<NormalService/>} />
        <Route path="/joint" element={<JointService/>} />
          <Route path="/attendance" element={<Attendance/>} />


  </Routes>
  </div>
 )
}

export default App
