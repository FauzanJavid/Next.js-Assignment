"use client";

import React, { useState } from 'react';

interface CouponCardProps {
    discount: string;
    isPercent?: boolean;
    code: string;
    description: string;
    fullDescription?: string;
    onCopy: (code: string) => void;
}

export default function CouponCard({
    discount,
    isPercent = false,
    code,
    description,
    fullDescription,
    onCopy
}: CouponCardProps) {
    const [expanded, setExpanded] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        onCopy(code);
    };

    return (
        <div className="coupon-card">
            <div className="coupon-badge">
                <div className="coupon-badge-bg"></div>
                <div className="coupon-badge-text">
                    {isPercent ? (
                        <>
                            <span>Flat</span>
                            <span className="amount">{discount}</span>
                        </>
                    ) : (
                        <>
                            <span className="amount">₹{discount}</span>
                        </>
                    )}
                </div>
            </div>
            <div className="coupon-content">
                <div className="coupon-header">
                    <span className="coupon-code">{code}</span>
                    <button className="copy-btn" onClick={handleCopy}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                        </svg>
                        Copy
                    </button>
                </div>
                <p className={`coupon-description ${expanded ? 'expanded' : ''}`}>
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
