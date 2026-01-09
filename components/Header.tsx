"use client";

import React from 'react';
import Image from 'next/image';

interface HeaderProps {
    onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
    return (
        <header className="header">
            <div className="logo">
                <Image
                    src="/Assets/ICON2_cropped 3.svg"
                    alt="SPACEZ Home"
                    width={24}
                    height={22}
                    className="logo-icon"
                />
                <span className="logo-text">SPACEZ</span>
            </div>
            <button className="hamburger" onClick={onMenuClick} aria-label="Menu">
                <span></span>
                <span></span>
                <span></span>
            </button>
        </header>
    );
}
