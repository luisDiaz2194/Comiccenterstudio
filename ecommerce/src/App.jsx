import {BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './components/Home/Home.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import useBodyClassByBreakpoint from './hooks/useBodyClassByBreakpoint.js'
function App() {
useBodyClassByBreakpoint(1024);
  return (
    <>
     <Router>
		<Navbar/>
		<Routes>
			<Route path='/' element={<Home/>} ></Route>
		</Routes>
	 </Router>
    </>
  )
}

export default App
