import { Link } from "react-router-dom"
import './Navbar.css'
import { FaCartArrowDown } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";

const Navbar = () => {
  return (
	<section className="header">
		<div className="top">
			<h1 className="logo">Comic<span className="secondspan">centerstudio</span></h1>
			<div className="icons">
				<button className="search-button">
					<CiSearch/>
				</button>
				<Link to='/carrito' className="cart-icon">
				<i className="fas fa-shopping-cart"></i>
				<FaCartArrowDown/>
				<span className="counter">0</span>
				</Link>
			</div>
		</div>
		<nav className="navbar">
			<ul className="nav-links">
				<li>
					<Link to="/">Home</Link>
				</li>	
				<li>
					<Link to="/anime">Anime</Link>
				</li>
				<li>
					<Link to="/contacto">Música</Link>
				</li>
				<li>
					<Link to="/cuadros">Cuadros</Link>
				</li>
			</ul>
		</nav>
		
	</section>
  )
}

export default Navbar
