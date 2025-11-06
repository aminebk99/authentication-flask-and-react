import { BrowserRouter, Route, Routes } from "react-router-dom"
import LoginForm from "./components/LoginForm"
import Profile from "./components/Profile"
import RegisterPage from "./components/RegisterPage"


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='' element={<LoginForm/>}/>
        <Route path='/login' element={<LoginForm/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/register' element={<RegisterPage/>}/>
      </Routes>
      </BrowserRouter>
  )
}

export default App