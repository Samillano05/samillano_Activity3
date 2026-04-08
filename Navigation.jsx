import { Link, Outlet } from 'react-router-dom';

function Navigation() {
  return (
    <>
      <nav>
        <div className="container">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/price-checker">Price Checker</Link></li>
            <li><Link to="/api-practice">API Practice</Link></li>
          </ul>
        </div>
      </nav>
      <div className="container">
        <Outlet />
      </div>
    </>
  );
}

export default Navigation;