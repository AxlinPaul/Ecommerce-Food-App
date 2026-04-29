import React,{useState} from "react"
import {Routes,Route} from 'react-router-dom'
import Homepage from './index.jsx'
import Log from "./login.jsx" 
import Register from "./register.jsx"
import Footer from "./footer.jsx"
import Seperatepg from "./seperatepg.jsx"
function App() {
  const [searchTerm,setSearchTerm] = useState("");
  return (

    <>
      <Routes>
        <Route path="/" element={
          <>
          <Homepage searchTerm={searchTerm} onSearch={setSearchTerm}/>
          <Footer/>
          </>
        }/>
        <Route path="/login" element={
          <Log/>
        } />
        <Route path="/signup" element={
          <Register/>
        } />
         <Route path="/recipes/:id" element={
          <>
          <Seperatepg/>
          <Footer/>
          </>
          
        } />
        
      </Routes>
    
        
      
    </>
  )
}

export default App