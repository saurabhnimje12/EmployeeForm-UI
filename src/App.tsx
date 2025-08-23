import Home from './components/Home'
import AddUser from './components/AddUser'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/addUser" element={<AddUser />} />
        <Route path="/editUser/:id" element={<AddUser />} />
    </Routes>
    </Router>
  )
}

export default App