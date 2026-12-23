
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import About from '../components/About';
import Footer from '../components/Footer';
import '../styles/Dashboard.css';

function Dashboard() {
  return (
    <main className="dashboard">
      <Navbar />
      <Hero />
      <Projects />
      <About />
      <Footer />
    </main>
  );
}

export default Dashboard;
