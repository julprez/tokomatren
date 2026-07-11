import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Calories from './pages/Calories'
import Training from './pages/Training'
import Weight from './pages/Weight'
import Couple from './pages/Couple'
import Nutrition from './pages/Nutrition'
import Profile from './pages/Profile'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Landing />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="calories" element={<Calories />} />
        <Route path="nutrition" element={<Nutrition />} />
        <Route path="training" element={<Training />} />
        <Route path="weight" element={<Weight />} />
        <Route path="couple" element={<Couple />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  )
}
