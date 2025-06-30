import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import JavaNotes from './pages/JavaNotes';
import Notes from './pages/Notes';
import Contact from './pages/Contact';
import NavBar from './components/NavBar';
import { NotesProvider } from './context/NotesContext';

function App() {
  return (
    <NotesProvider>
      <Router>
        <div className="App">
          <NavBar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/java" element={<JavaNotes />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </Router>
    </NotesProvider>
  );
}

export default App;
