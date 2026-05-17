import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProjectsPage from './pages/ProjectsPage';
import './styles/global.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
      </Routes>
      <footer style={{ textAlign: 'center', padding: '2rem', background: 'var(--white)', marginTop: '4rem' }}>
        <p>&copy; {new Date().getFullYear()} Attaalmanan Mohammed Ahmed. All rights reserved.</p>
      </footer>
    </Router>
  );
}

export default App;
