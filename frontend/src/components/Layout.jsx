import React from 'react';
import Navbar from './Navbar';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-brand-dark selection:bg-white selection:text-black">
      {/* Global Unified Menu Bar Layout Node */}
      <Navbar />

      {/* Main Execution View Layer Frame */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}