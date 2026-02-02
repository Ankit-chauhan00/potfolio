import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Contacts from './pages/Contacts'
import Projects from './pages/Projects'
import About from './pages/About'
import Home from './pages/Home'

const App = () => {
  return (
    <main className='bg-slate-300/20'>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/about' element={<About/>}/>
          <Route path='/projects' element={<Projects/>}/>
          <Route path='/contacts' element={<Contacts/>}/>
        </Routes>
    </main>
  )
}

export default App