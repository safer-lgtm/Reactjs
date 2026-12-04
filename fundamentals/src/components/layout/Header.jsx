import './header.css'
import Navbar from './Navbar.jsx'

export default function Header() {
  
  return (
    <header className="site-header">
      <div className="site-logo">
        <a href="#home">My App</a>
      </div>
      
      <Navbar />
    </header>
  );

}