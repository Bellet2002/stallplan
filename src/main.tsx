import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Login from './pages/login.tsx'
import UserPage from './features/user/userPage.tsx'
import { BrowserRouter as Router, Routes, Route, Navigate, BrowserRouter } from 'react-router-dom'
import AuthRoute from './features/authentication/authRoute.tsx'
import UserProfileRoute from './features/authentication/userProfileRoute.tsx'
import WelcomePage from './features/newUser/pages/welcomePage.tsx'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/newUser/welcomePage"
                    element={
                        <AuthRoute>
                            <WelcomePage />
                        </AuthRoute>
                    }
                />

                <Route
                    path="/"
                    element={
                        <AuthRoute>
                            <UserProfileRoute>
                                <App />
                            </UserProfileRoute>
                        </AuthRoute>
                    }
                />

                <Route
                    path="/stableUser/userPage"
                    element={
                        <AuthRoute>
                            <UserProfileRoute>
                                <UserPage />
                            </UserProfileRoute>
                        </AuthRoute>
                    }
                />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    </StrictMode>
);