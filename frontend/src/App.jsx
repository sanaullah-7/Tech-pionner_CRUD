import { BrowserRouter as Router,Routes,Route } from "react-router-dom"
import User from "./getUsers/User"
import AddUser from "./AddUser/AddUser"


function App() {
 

  return (
    <>
    <Router>
      <Routes>
        <Route path="/"  element={<User/>}/>
        <Route path="/add"  element={<AddUser/>}/>
      </Routes>
    </Router>
  
    </>
  )
}

export default App
