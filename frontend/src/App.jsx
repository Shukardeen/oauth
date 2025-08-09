
import './App.css'
import { Outlet } from 'react-router-dom'

function App() {

  return (
    <div className='bg-[#212121] h-screen flex items-center justify-center'>
      <Outlet />
    </div>
  )
}

export default App
