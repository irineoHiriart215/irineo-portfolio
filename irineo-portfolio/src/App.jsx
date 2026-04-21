import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import ScrollTop from './components/ScrollTop';
import Contact from './components/Contact';
import ProjectShowcase from './components/ProjectShowcase';
import ProjectDetail from './sections/ProjectDetail';
import ResearchShowcase from './components/ResearchShowcase';

function App() {
  
  return (
    <Router>
      <main id="top" className='min-h-screen'>
          <ScrollTop/>
          <NavBar />
          <Routes>
            <Route path='/' element={
              <>
              <Hero />
              <div id="project"><ProjectShowcase /></div>
              <div id="research"><ResearchShowcase/></div>
              </>
            } />
            <Route path='/project/:projectId' element={<ProjectDetail/>}/>
            <Route path='/research/:projectId' element={<ProjectDetail/>}/>

        </Routes>
        <div id="contact"><Contact/></div>
      </main>
    </Router>
  )
}

export default App;
