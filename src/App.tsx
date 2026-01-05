import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SolicitationAuthoringPage from './pages/SolicitationAuthoringPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SolicitationAuthoringPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
