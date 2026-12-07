import Navbar from './components/Navbar'
import { Hero, About, Treatments, Doctors, Why, Reviews } from './components/Sections'
import Appointment from './components/Appointment'
import { Contact, Footer } from './components/Contact'
export default function App() {
  return (<><Navbar /><main><Hero /><About /><Treatments /><Doctors /><Why /><Reviews /><Appointment /><Contact /></main><Footer /></>)
}
