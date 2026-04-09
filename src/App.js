import React from 'react'
import Home from './pages/Home'

import Sidebar from './components/Sidebar'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Portfolio from './components/Portfolio'
import bootom from './components/bootom'

function App() {
  return (
 <div>
  
  <Sidebar/>
<BrowserRouter>
<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/about' element={<About/>}/>
<Route path='/Contact' element={<Contact/>}/>
<Route path='/Experience' element={<Experience/>}/>
<Route path='/Portfolio' element={<Portfolio/>}/>
<Route path='/Sidebar' element={<Sidebar/>}/>
</Routes>
</BrowserRouter>

 </div>




  )
}

export default App