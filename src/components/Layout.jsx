import React from 'react';
import Header from './Header';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex flex-col">
            <div className="w-full">
                <Header />
            </div>
            <main className="flex-grow w-full px-4 md:px-6 py-4">
                {children}
            </main>
            <footer className="text-center p-4 text-gray-500 text-sm">
                © {new Date().getFullYear()} Skill Gap Analyzer. Build your future today.
            </footer>
        </div>
    );
};

export default Layout;
