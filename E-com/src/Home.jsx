import { Link } from 'react-router-dom';
import './home.css';
function Home() {
  return (
    <div className="home">
      <header className="header">
        <h1>My E-Commerce</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/Products">Products</Link>
          <Link to="/About">About</Link> 
          <Link to="/">Contact</Link>
        </nav>
      </header>
      <section className="hero">
        <h2>Welcome to My Store</h2>
        <p>Find the best products at the best prices.</p>
        <button>Shop Now</button>
      </section>
      <footer className="footer">
        <p>© 2026 My E-Commerce. All rights reserved.</p>
      </footer>
    </div>
  );
}
export default Home;