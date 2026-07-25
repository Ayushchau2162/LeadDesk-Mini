import Navbar from '../components/Navbar';
import LeadForm from '../components/LeadForm';
import styles from '../styles/LandingPage.module.css';

const LandingPage = () => {
  return (
    <div className={styles.wrapper}>
      <Navbar />
      
      {/* Hero Section */}
      <header className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <h1>Capture More Leads with <span>LeadDesk Mini</span></h1>
            <p>The ultimate lead management solution for growing businesses. Track, manage, and close deals faster than ever before.</p>
            <div className={styles.stats}>
              <div className={styles.statItem}>
                <strong>10k+</strong>
                <span>Leads Captured</span>
              </div>
              <div className={styles.statItem}>
                <strong>99%</strong>
                <span>Client Satisfaction</span>
              </div>
            </div>
          </div>
          <div className={styles.heroForm}>
            <LeadForm />
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className={styles.features}>
        <div className="container">
          <h2 className="text-center mb-4">Why Choose Us?</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <div className={styles.icon}>🚀</div>
              <h3>Fast Setup</h3>
              <p>Get your lead capture forms live in minutes with our intuitive interface.</p>
            </div>
            <div className={styles.card}>
              <div className={styles.icon}>📊</div>
              <h3>Real-time Analytics</h3>
              <p>Monitor your lead performance with our comprehensive admin dashboard.</p>
            </div>
            <div className={styles.card}>
              <div className={styles.icon}>🔒</div>
              <h3>Secure Data</h3>
              <p>Your data is encrypted and stored securely using industry standards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <p>© 2024 LeadDesk Mini. All rights reserved.</p>
          <p>
            Built for <a href="https://digitalheroesco.com" target="_blank" rel="noopener noreferrer">Digital Heroes Training Task</a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
