import { Route, Routes, useLocation } from 'react-router-dom'
import AnnouncementBar from './components/AnnouncementBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import Home from './pages/Home'
import Collection from './pages/Collection'
import Product from './pages/Product'
import Cart from './pages/Cart'

function PageShell({ children }) {
  const { pathname } = useLocation()
  return (
    <div key={pathname} className="page-transition">
      {children}
    </div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-white text-black">
      <AnnouncementBar />
      <Navbar key={location.pathname} />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <PageShell>
                <Home />
              </PageShell>
            }
          />
          <Route
            path="/collection"
            element={
              <PageShell>
                <Collection />
              </PageShell>
            }
          />
          <Route
            path="/collection/:slug"
            element={
              <PageShell>
                <Collection />
              </PageShell>
            }
          />
          <Route
            path="/products/:slug"
            element={
              <PageShell>
                <Product />
              </PageShell>
            }
          />
          <Route
            path="/cart"
            element={
              <PageShell>
                <Cart />
              </PageShell>
            }
          />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  )
}
