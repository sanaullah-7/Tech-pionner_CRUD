import { BrowserRouter as Router,Routes,Route } from "react-router-dom"
import User from "./getUsers/User"
import AddUser from "./AddUser/AddUser"
import UpdateUser from "./updateUser/UpdateUser"


function App() {
 

  return (
    <>
    <Router>
      <Routes>
        <Route path="/"  element={<User/>}/>
        <Route path="/add"  element={<AddUser/>}/>
        <Route path="/update/:id"  element={<UpdateUser/>}/>
        
      </Routes>
    </Router>
  
    </>
  )
}

export default App
