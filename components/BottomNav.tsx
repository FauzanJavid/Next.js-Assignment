"use client";

import React from 'react';

interface BottomNavProps {
    isSignedIn: boolean;
    onNavClick: (item: string) => void;
    onAuthToggle: () => void;
}

const navItems = [
    { id: 'explore', label: 'Explore', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><path d="M21 21l-4.35-4.35"></path></svg>` },
    { id: 'offers', label: 'Offers', icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 5H3a1 1 0 00-1 1v4a1 1 0 001 1 2 2 0 010 4 1 1 0 00-1 1v4a1 1 0 001 1h18a1 1 0 001-1v-4a1 1 0 00-1-1 2 2 0 010-4 1 1 0 001-1V6a1 1 0 00-1-1z"></path></svg>` },
    { id: 'bookings', label: 'Bookings', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>` },
    { id: 'wishlist', label: 'Wishlist', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"></path></svg>` },
];

export default function BottomNav({ isSignedIn, onNavClick, onAuthToggle }: BottomNavProps) {
    const lastItem = isSignedIn
        ? { id: 'signout', label: 'Sign Out', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>` }
        : { id: 'signin', label: 'Sign In', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg>` };

    const allItems = [...navItems, lastItem];

    const handleClick = (item: { id: string; label: string }) => {
        if (item.id === 'signin' || item.id === 'signout') {
            onAuthToggle();
        } else {
            onNavClick(item.label);
        }
    };

    return (
        <nav className="bottom-nav">
            {allItems.map((item) => (
                <button
                    key={item.id}
                    className={`nav-item ${item.id === 'offers' ? 'active' : ''}`}
                    onClick={() => handleClick(item)}
                >
                    <span dangerouslySetInnerHTML={{ __html: item.icon }} />
                    <span>{item.label}</span>
                </button>
            ))}
        </nav>
    );
}
