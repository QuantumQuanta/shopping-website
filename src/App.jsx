import { useState, useEffect } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import RequireAuth, { IsLoggedIn } from "./components/RquireAuth";
import { AuthProvider } from "./utilities/auth";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";


function App() {
  const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ y: 10, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    exit={{ y: -10, opacity: 0 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);
  return (
    <AuthProvider>
      <AnimatePresence>
        <Routes>
          <Route
            path="/"
            element={
              <PageWrapper>
                <Home />
              </PageWrapper>
            }
          />
          <Route
            path="profile"
            element={
              <RequireAuth>
                <PageWrapper>
                <Profile />
                </PageWrapper>
              </RequireAuth>
            }
          />
          <Route
            path="product"
            element={
              <PageWrapper>
                <Products />
              </PageWrapper>
            }
          />
          <Route
            path="login"
            element={
              <PageWrapper>
                <Login />
              </PageWrapper>
            }
          />
          <Route
            path="cart"
            element={
              <RequireAuth>
                <PageWrapper>
                  <Cart />
                </PageWrapper>
              </RequireAuth>
            }
          />
          <Route
            path="signup"
            element={
              <IsLoggedIn>
                <PageWrapper>
                  <Signup />
                </PageWrapper>
              </IsLoggedIn>
            }
          />
        </Routes>
      </AnimatePresence>
      <Navbar />
    </AuthProvider>
  );
}

export default App;
