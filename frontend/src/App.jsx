import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useState } from 'react';
import Dashboard from './components/Dashboard';
import InternForm from './components/InternForm';
import InternList from './components/InternList';
import VerifyIntern from './components/VerifyIntern';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

function App() {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <BrowserRouter>
            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 4000,
                    style: {
                        background: '#fff',
                        color: '#333',
                        border: '1px solid #e5e7eb',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    },
                    success: {
                        iconTheme: {
                            primary: '#10b981',
                            secondary: '#fff',
                        },
                    },
                    error: {
                        iconTheme: {
                            primary: '#ef4444',
                            secondary: '#fff',
                        },
                    },
                }}
            />

            <Routes>
                {/* Public Routes - Standalone (No parent wrapper) */}
                <Route path="/login" element={<Login />} />
                <Route path="/verify" element={<VerifyIntern />} />

                {/* Protected Admin Routes - With Sidebar Layout */}
                <Route path="/*" element={
                    <ProtectedRoute>
                        <div className="min-h-screen flex bg-gray-50">
                            <Sidebar
                                isOpen={sidebarOpen}
                                onToggle={() => setSidebarOpen(!sidebarOpen)}
                            />

                            <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
                                <Header
                                    sidebarOpen={sidebarOpen}
                                    onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                                />
                                <main className="p-6 pt-24">
                                    <Routes>
                                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                                        <Route path="/dashboard" element={<Dashboard />} />
                                        <Route path="/interns" element={<InternList />} />
                                        <Route path="/add-intern" element={<InternForm />} />
                                        <Route path="/edit-intern/:id" element={<InternForm />} />
                                    </Routes>
                                </main>
                            </div>
                        </div>
                    </ProtectedRoute>
                } />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
