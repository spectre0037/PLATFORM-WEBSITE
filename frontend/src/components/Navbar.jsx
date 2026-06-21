import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Agency Services' },
    { path: '/marketplace', label: 'Software Marketplace' },
    { path: '/courses', label: 'Technical Courses' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-brand-border bg-brand-dark/80 backdrop-blur-md transition-all duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Brand Logo Anchor Layout */}
          <div className="flex flex-1 items-center justify-between sm:items-stretch">
            <Link to="/" className="flex items-center space-x-2 group">
              <span className="h-6 w-6 rounded bg-white text-black font-bold flex items-center justify-center text-sm transition-transform group-hover:rotate-12">
                Ω
              </span>
              <span className="text-sm font-semibold tracking-wider uppercase text-white group-hover:text-brand-gray transition-colors">
                NEXTGEN // SYSTEM
              </span>
            </Link>

            {/* Core Pillars Navigation Links */}
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-3 py-2 text-xs font-medium tracking-wide rounded transition-all duration-150 ${
                      isActive(link.path)
                        ? 'bg-brand-muted text-white border border-brand-border'
                        : 'text-brand-gray hover:bg-brand-muted/40 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Call-to-Action Utility Wrapper Area */}
          <div className="flex items-center space-x-3">
            <Link
              to="/courses"
              className="hidden md:inline-flex items-center justify-center rounded bg-white px-3 py-1.5 text-xs font-semibold text-black transition-all hover:bg-brand-gray"
            >
              Access Portal
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}