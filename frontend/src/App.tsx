import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import { PlaceholderPage } from './pages/Placeholder';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/analytics" element={<PlaceholderPage />} />
          <Route path="/users" element={<PlaceholderPage />} />
          <Route path="/roles" element={<PlaceholderPage />} />
          <Route path="/content" element={<PlaceholderPage />} />
          <Route path="/logs" element={<PlaceholderPage />} />
          <Route path="/settings" element={<PlaceholderPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
