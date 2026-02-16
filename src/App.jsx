import { useContext, useState } from 'react'
import './App.css'
import Login from './components/Login'
import Navbar from './components/Navbar'
import { Provider } from './Provider'
import Theme from './components/Theme '


function App() {
  return (
    <Provider >
      <Login />
      <Navbar />
      <Theme />
    </Provider>
  )
}

export default App
