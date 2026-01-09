"use client";

import React, { useState } from 'react';
import Image from 'next/image';

interface PaymentOfferProps {
    bank: string;
    logo: string;
    discount: string;
    description: string;
    fullDescription?: string;
    badgeColor?: string;
    onReadMore?: () => void;
}

export default function PaymentOffer({
    bank,
    logo,
    discount,
    description,
    fullDescription,
    badgeColor = '#27AE60'
}: PaymentOfferProps) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="payment-card">
            <div className="payment-badge" style={{ background: badgeColor }}>
                <span className="payment-badge-text">{discount}</span>
            </div>
            <div className="payment-content">
                <div className="payment-header">
                    <Image
                        src={logo}
                        alt={bank}
                        width={32}
                        height={32}
                        className="payment-logo"
                    />
                    <span className="payment-name">{bank}</span>
                </div>
                <p className="payment-description">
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
