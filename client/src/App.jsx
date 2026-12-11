import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import ChatBox from "./components/ChatBox";
import Credits from "./pages/Credits";
import Community from "./pages/Community";
import { assets } from "./assets/assets";
import './assets/prism.css'
import Loading from "./pages/Loading";
import { useAppContext } from "./context/AppContext";
import Login from "./pages/Login";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Policy from "./pages/Policy";
import Terms from "./pages/Terms";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import FAQ from "./pages/FAQ";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import {Toaster} from 'react-hot-toast'

const DashboardLayout = ({ isMenuOpen, setIsMenuOpen, children }) => (
  <div className="dark:bg-gradient-to-b from-[#242124] to-[#000000] dark:text-white">
    {!isMenuOpen && (
      <img
        src={assets.menu_icon}
        alt=""
        className="absolute top-3 left-3 w-8 h-8 cursor-pointer md:hidden not-dark:invert"
        onClick={() => setIsMenuOpen(true)}
      />
    )}
    <div className="flex h-screen w-screen">
      <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      {children}
    </div>
  </div>
);

const App = () => {

  const { user, loadingUser, theme } = useAppContext()

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { pathname } = useLocation()

  if (pathname === '/loading' || loadingUser) return <Loading />

  const isDark = theme === 'dark';

  return (
    <>
      <Toaster
        position="top-right"
        gutter={10}
        toastOptions={{
          duration: 3500,
          style: {
            background: isDark ? '#1f1828' : '#ffffff',
            color: isDark ? '#f3e8ff' : '#1f2937',
            border: isDark
              ? '1px solid rgba(164, 86, 247, 0.35)'
              : '1px solid rgba(164, 86, 247, 0.25)',
            borderRadius: '12px',
            padding: '12px 16px',
            fontSize: '14px',
            fontWeight: 500,
            boxShadow: isDark
              ? '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
              : '0 10px 25px -5px rgba(109, 40, 217, 0.12)',
          },
          success: {
            iconTheme: {
              primary: '#A456F7',
              secondary: '#ffffff',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: '#ffffff',
            },
          },
        }}
      />
      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <DashboardLayout isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}>
                <ChatBox />
              </DashboardLayout>
            ) : (
              <Home />
            )
          }
        />
        <Route
          path="/credits"
          element={
            user ? (
              <DashboardLayout isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}>
                <Credits />
              </DashboardLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/community"
          element={
            user ? (
              <DashboardLayout isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}>
                <Community />
              </DashboardLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/profile"
          element={
            user ? (
              <DashboardLayout isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}>
                <Profile />
              </DashboardLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/settings"
          element={
            user ? (
              <DashboardLayout isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}>
                <Settings />
              </DashboardLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <Login />}
        />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<Policy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

export default App;
