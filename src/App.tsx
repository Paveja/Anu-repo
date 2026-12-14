import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import BlogsPage from './BlogsPage'
import ProductPage from './ProductPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/blogs" replace />} />
      <Route path="/blogs" element={<BlogsPage />} />
      <Route path="/home" element={<ProductPage />} />
      <Route path="*" element={<Navigate to="/blogs" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
