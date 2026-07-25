import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/Navbar.module.css';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link to="/" className={styles.logo}>
          LeadDesk<span>Mini</span>
        </Link>
        <div className={styles.links}>
          <Link to="/">Home</Link>
          {user ? (
            <>
              <Link to="/admin">Dashboard</Link>
              <button onClick={logout} className={styles.logoutBtn}>Logout</button>
            </>
          ) : (
            <Link to="/login" className={styles.loginBtn}>Admin Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
