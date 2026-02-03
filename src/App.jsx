import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar.jsx"
import Home from "./pages/Home"
import Doctors from "./pages/Doctors"
import BookAppointment from "./pages/BookAppointment"
import MyAppointments from "./pages/MyAppointments"
import Contact from "./pages/Contact"


<Route path="/book" element={<BookAppointment />} />



function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div style={{ paddingTop: "70px" }}>


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/book" element={<BookAppointment />} />
        <Route path="/appointments" element={<MyAppointments />} />
        
        <Route path="/contact" element={<Contact />} />
      </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App


