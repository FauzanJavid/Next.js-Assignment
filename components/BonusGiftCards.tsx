"use client";

import React from 'react';

interface BonusGiftCardsProps {
    isSignedIn: boolean;
    onClaimClick: () => void;
}

export default function BonusGiftCards({ isSignedIn, onClaimClick }: BonusGiftCardsProps) {
    if (isSignedIn) {
        return null; // Gift cards are shown individually when signed in
    }

    return (
        <div className="bonus-section">
            <h3 className="section-title">Bonus gift cards:</h3>
            <div className="bonus-promo">
                <div className="bonus-promo-text">
                    <p className="bonus-promo-title">Assured vouchers up to</p>
                    <p className="bonus-promo-amount">₹1000 <span className="sparkle">✨</span></p>
                    <p className="bonus-promo-subtitle">of trending brands</p>
                </div>
                <div className="bonus-promo-cards">
                    <div className="promo-card card-400">
                        <span className="promo-card-amount">₹400</span>
                    </div>
                    <div className="promo-card card-500">
                        <span className="promo-card-amount">₹500</span>
                    </div>
                </div>
            </div>
            <button className="claim-btn" onClick={onClaimClick}>
                Claim gift cards »
            </button>
        </div>
    );
}
