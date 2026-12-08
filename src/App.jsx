import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Events from './pages/Events';
import Projects from './pages/Projects';
import Board from './pages/Board';
import News from './pages/News';
import Join from './pages/Join';
import Sponsor from './pages/Sponsor';
import Register from './pages/Register';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import EventDetail from './pages/EventDetail';

const pages = [
  ['', Home], ['about', About], ['events', Events], ['events/:id', EventDetail], ['projects', Projects], ['board', Board],
  ['news', News], ['join', Join], ['sponsor', Sponsor], ['register', Register], ['contact', Contact], ['privacy', Privacy],
];

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* English lives at /, Khmer at /km */}
        {['', '/km'].flatMap((prefix) =>
          pages.map(([path, Page]) => {
            const full = `${prefix}/${path}`;
            return <Route key={full} path={full} element={<Page key={full} />} />;
          }),
        )}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
