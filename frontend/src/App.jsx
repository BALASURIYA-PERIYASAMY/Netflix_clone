import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext, useEffect } from 'react';
import { AuthContext } from './context/AuthContext';

// Import Pages (To be created)
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import MyList from './pages/MyList';
import Search from './pages/Search';
import VideoPlayer from './pages/VideoPlayer';
import { seedDatabase } from './seedFirebase';

function App() {
  const { user } = useContext(AuthContext);

  useEffect(() => {
    // Automatically seed Firestore with starting movies on app load
    seedDatabase();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
        <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />
        <Route path="/mylist" element={user ? <MyList /> : <Navigate to="/login" />} />
        <Route path="/search" element={user ? <Search /> : <Navigate to="/login" />} />
        <Route path="/watch/:id" element={user ? <VideoPlayer /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
