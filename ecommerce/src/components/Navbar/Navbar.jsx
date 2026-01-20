import { Link } from "react-router-dom"
import './Navbar.css'
import { FaCartArrowDown } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { MdMusicNote } from "react-icons/md";
import { IoHome } from "react-icons/io5";
import { MdPictureInPicture } from "react-icons/md";
import { GiPyromaniac } from "react-icons/gi";

const Navbar = () => {
  return (
	<section className="header">
		<div className="top">
		<Link to='/'>
			<h1 className="logo">Comic<span className="secondspan">centerstudio</span></h1></Link>
			<div className="icons">
				<button className="search-button">
					<FaSearch />
				</button>
				<Link to='/carrito' className="cart-icon">
				<FaCartArrowDown/>
				<span className="counter">0</span>
				</Link>
			</div>
		</div>
		<nav className="navbar">
			<ul className="nav-links">
				<li className="nav-link-item">
					<Link to="/">
					<IoHome/>
					Home</Link>
				</li>	
				<li className="nav-link-item">
					<Link to="/anime">
					<GiPyromaniac/>
					Anime</Link>
				</li>
				<li className="nav-link-item">
					<Link to="/contacto">
					<MdMusicNote/>
					Musica</Link>
				</li>
				<li className="nav-link-item">
					<Link to="/cuadros">
					<MdPictureInPicture/>
					Cuadros</Link>
				</li>
			</ul>
		</nav>
		
	</section>
  )
}

export default Navbar
