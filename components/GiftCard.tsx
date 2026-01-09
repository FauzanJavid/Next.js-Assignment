"use client";

import React, { useState } from 'react';
import Image from 'next/image';

interface GiftCardProps {
    brand: string;
    logo: string;
    amount: string;
    description: string;
    fullDescription?: string;
    badgeColor?: string;
    onCollect: (brand: string) => void;
}

export default function GiftCard({
    brand,
    logo,
    amount,
    description,
    fullDescription,
    badgeColor = '#1F2937',
    onCollect
}: GiftCardProps) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="gift-card">
            <div className="gift-badge" style={{ background: badgeColor }}>
                <span className="gift-badge-text">₹{amount}</span>
            </div>
            <div className="gift-content">
                <div className="gift-header">
                    <div className="gift-brand">
                        <Image
                            src={logo}
                            alt={brand}
                            width={32}
                            height={32}
                            className="gift-brand-logo"
                        />
                        <span className="gift-brand-name">{brand}</span>
                    </div>
                    <button className="collect-btn" onClick={() => onCollect(brand)}>
                        Collect
                    </button>
                </div>
                <p className="gift-description">
                    {expanded && fullDescription ? fullDescription : description}
                </p>
                {fullDescription && (
                    <button
                        className="read-more-btn"
                        onClick={() => setExpanded(!expanded)}
                    >
                        {expanded ? 'Show less' : 'Read more'}
                    </button>
                )}
            </div>
        </div>
    );
}
