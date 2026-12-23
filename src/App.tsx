import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { EventsPage } from './pages/EventsPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { GlampingPage } from './pages/GlampingPage';
import { HotelPage } from './pages/HotelPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="eventos" element={<EventsPage />} />
        <Route path="eventos/:id" element={<EventDetailPage />} />
        <Route path="glamping" element={<GlampingPage />} />
        <Route path="hotel" element={<HotelPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
