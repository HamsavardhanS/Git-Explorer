import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import RepoInsights from './pages/RepoInsights';
import UserProfile from './pages/UserProfile';
import Compare from './pages/Compare';

// Placeholder pages for now to avoid errors until they are implemented
// If pages/Home.jsx and pages/RepoInsights.jsx don't exist yet, we should create them as placeholders first or importing them will fail.
// I'll create placeholders in the same turn if possible or assume I will create them next. 
// Safest is to create placeholders NOW.

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/repo/:owner/:repo" element={<RepoInsights />} />
          <Route path="/user/:username" element={<UserProfile />} />
          <Route path="/compare" element={<Compare />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
