import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { LibraryShowcase } from './screens/LibraryShowcase';
import { CompanyPage } from './screens/CompanyPage';

function Home() {
  return (
    <div className="min-h-screen bg-warm-gray-1 flex flex-col items-center justify-center p-lg font-text">
      <div className="max-w-md w-full bg-white border border-warm-gray-2 p-lg rounded-sm shadow-md text-center flex flex-col gap-md">
        <span className="text-6xl">🍓</span>
        <h1 className="text-heading-lg font-bold text-neutral-900 m-0">Strawberry Portal</h1>
        <p className="text-paragraph-sm text-neutral-600 m-0">
          This workspace hosts the live mirror of the Figma design system and screens.
        </p>
        <div className="flex flex-col gap-sm mt-sm">
          <Link 
            to="/screen/company-page" 
            className="w-full bg-purple hover:bg-burgundy text-white font-semibold py-sm px-md rounded-sm transition-all text-label-md shadow-sm"
          >
            Go to Modified Company Page Screen
          </Link>
          <Link 
            to="/library" 
            className="w-full border border-purple hover:bg-light-pink-40 text-purple font-semibold py-sm px-md rounded-sm transition-all text-label-md shadow-sm"
          >
            Go to Component Library Showcase
          </Link>
          <a 
            href="https://www.figma.com/design/KP2YfQWZ7kQc4MpWVbHcBn" 
            target="_blank" 
            rel="noreferrer"
            className="w-full border border-warm-gray-3 hover:bg-warm-gray-2 text-neutral-900 font-semibold py-sm px-md rounded-sm transition-all text-label-md shadow-sm"
          >
            Open Figma File
          </a>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/library" element={<LibraryShowcase />} />
        <Route path="/screen/company-page" element={<CompanyPage />} />
      </Routes>
    </Router>
  );
}

export default App;
