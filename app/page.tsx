"use client";

import React, { useState, useCallback } from 'react';
import Header from '@/components/Header';
import TabNavigation from '@/components/TabNavigation';
import CouponCard from '@/components/CouponCard';
import GiftCard from '@/components/GiftCard';
import PaymentOffer from '@/components/PaymentOffer';
import BonusGiftCards from '@/components/BonusGiftCards';
import BottomNav from '@/components/BottomNav';
import Toast from '@/components/Toast';

// Coupon data
const coupons = [
    {
        id: 1,
        discount: '1,500',
        code: 'LONGSTAY',
        description: '15% off when you book for 5 days or more and 20% off when you book for 30 days or more.',
        fullDescription: '15% off when you book for 5 days or more and 20% off when you book for 30 days or more. Valid on all properties across India. Cannot be combined with other offers. Minimum booking value of ₹5,000 required.',
    },
    {
        id: 2,
        discount: '3,000',
        code: 'EARLYBIRD',
        description: '15% off when you book for 5 days or more and 20% off when you book for 30 days or more.',
        fullDescription: '15% off when you book for 5 days or more and 20% off when you book for 30 days or more. Book at least 30 days in advance to avail this offer. Valid on select premium properties.',
    },
    {
        id: 3,
        discount: '10%',
        isPercent: true,
        code: 'RUSHDEAL',
        description: '15% off when you book for 5 days or more and 20% off when you book for 30 days or more.',
        fullDescription: '15% off when you book for 5 days or more and 20% off when you book for 30 days or more. Last minute bookings only - valid for check-ins within 48 hours.',
    },
];

// Gift card data
const giftCards = [
    {
        id: 1,
        brand: 'MYNTRA',
        amount: '1500',
        logo: '/Assets/myntra-1.svg',
        badgeColor: '#D41C9B',
        description: 'Get this gift voucher on booking above ₹1500',
        fullDescription: 'Get this gift voucher on booking above ₹1500. Valid on all Myntra products. Gift card will be sent to your registered email within 24 hours of checkout.',
    },
    {
        id: 2,
        brand: 'HAMMER',
        amount: '1000',
        logo: '/Assets/hammer-seeklogo.svg',
        badgeColor: '#000000',
        description: 'Get this gift voucher on booking above ₹1500',
        fullDescription: 'Get this gift voucher on booking above ₹1500. Valid on all Hammer audio products. Gift card will be sent to your registered email within 24 hours of checkout.',
    },
];

// Payment offers data
const paymentOffers = [
    {
        id: 1,
        bank: 'HDFC BANK',
        discount: '10% OFF',
        logo: '/Assets/hdfc-bank-logo-04.svg',
        badgeColor: '#3168CF',
        description: 'Get 10% off on booking above ₹1500',
        fullDescription: 'Get 10% off on booking above ₹1500. Maximum discount of ₹500. Valid on HDFC credit and debit cards. Offer valid till end of month.',
    },
];

export default function OffersPage() {
    const [activeTab, setActiveTab] = useState('coupons');
    const [isSignedIn, setIsSignedIn] = useState(false);
    const [toast, setToast] = useState({ message: '', isVisible: false });

    const showToast = useCallback((message: string) => {
        setToast({ message, isVisible: true });
    }, []);

    const hideToast = useCallback(() => {
        setToast({ message: '', isVisible: false });
    }, []);

    const handleCopy = (code: string) => {
        navigator.clipboard?.writeText(code);
        showToast(`Code "${code}" copied to clipboard!`);
    };

    const handleCollect = (brand: string) => {
        showToast(`${brand} gift card collected successfully!`);
    };

    const handleClaimGiftCards = () => {
        showToast('Redirecting to gift cards...');
    };

    const handleSignIn = () => {
        showToast('Redirecting to sign in...');
        setTimeout(() => setIsSignedIn(true), 500);
    };

    const handleSignOut = () => {
        showToast('Signed out successfully!');
        setIsSignedIn(false);
    };

    const handleAuthToggle = () => {
        if (isSignedIn) {
            showToast('Signed out successfully!');
            setIsSignedIn(false);
        } else {
            showToast('Signed in successfully!');
            setIsSignedIn(true);
        }
    };

    const handleNavClick = (item: string) => {
        showToast(`Navigating to ${item}...`);
    };

    const handleMenuClick = () => {
        showToast('Menu opened!');
    };

    const handleTabChange = (tab: string) => {
        setActiveTab(tab);
        // Scroll to the corresponding section
        const sectionId = tab === 'coupons' ? 'coupons-section' :
            tab === 'giftcards' ? 'giftcards-section' :
                'payment-section';
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <>
            <Header onMenuClick={handleMenuClick} />

            <main className="main-content">
                {/* Fixed Header Frame - Contains title, sign-in, and tabs */}
                <div className="sticky-header-frame">
                    <h1 className="page-title">Offers</h1>

                    {!isSignedIn ? (
                        <>
                            <p className="page-subtitle">Sign in to unlock exclusive additional rewards</p>
                            <button className="sign-in-btn" onClick={handleSignIn}>
                                Sign in
                            </button>
                        </>
                    ) : (
                        <p className="page-subtitle">Book directly with us to get exclusive benefits</p>
                    )}

                    <TabNavigation activeTab={activeTab} onTabChange={handleTabChange} />
                </div>

                {/* Spacer for fixed header frame */}
                <div className={`sticky-header-spacer ${isSignedIn ? 'signed-in' : ''}`}></div>


                {/* Coupons Section */}
                <section id="coupons-section">
                    <h3 className="section-title">Sitewide coupons:</h3>
                    {coupons.map((coupon) => (
                        <CouponCard
                            key={coupon.id}
                            discount={coupon.discount}
                            isPercent={coupon.isPercent}
                            code={coupon.code}
                            description={coupon.description}
                            fullDescription={coupon.fullDescription}
                            onCopy={handleCopy}
                        />
                    ))}
                </section>

                {/* Bonus Gift Cards Section */}
                <section id="giftcards-section">
                    <BonusGiftCards
                        isSignedIn={isSignedIn}
                        onClaimClick={handleClaimGiftCards}
                    />

                    {isSignedIn && (
                        <>
                            <h3 className="section-title">Bonus gift cards:</h3>
                            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: 'var(--spacing-md)' }}>
                                Collect any or multiple of these
                            </p>
                            {giftCards.map((card) => (
                                <GiftCard
                                    key={card.id}
                                    brand={card.brand}
                                    logo={card.logo}
                                    amount={card.amount}
                                    badgeColor={card.badgeColor}
                                    description={card.description}
                                    fullDescription={card.fullDescription}
                                    onCollect={handleCollect}
                                />
                            ))}
                        </>
                    )}
                </section>

                {/* Payment Offers Section */}
                <section id="payment-section" className="payment-section">
                    <h3 className="section-title">Payment offers:</h3>
                    {isSignedIn ? (
                        paymentOffers.map((offer) => (
                            <PaymentOffer
                                key={offer.id}
                                bank={offer.bank}
                                logo={offer.logo}
                                discount={offer.discount}
                                badgeColor={offer.badgeColor}
                                description={offer.description}
                                fullDescription={offer.fullDescription}
                            />
                        ))
                    ) : (
                        <>
                            <div className="unlock-offers">
                                <div className="unlock-content">
                                    <p className="unlock-title">Save more on your bookings</p>
                                    <p className="unlock-subtitle">upto 15% Off</p>
                                    <p className="unlock-description">on select payment methods</p>
                                </div>
                            </div>
                            <button className="unlock-btn" onClick={handleSignIn}>
                                Unlock offers »
                            </button>
                        </>
                    )}
                </section>
            </main>

            <BottomNav isSignedIn={isSignedIn} onNavClick={handleNavClick} onAuthToggle={handleAuthToggle} />

            <Toast
                message={toast.message}
                isVisible={toast.isVisible}
                onClose={hideToast}
            />
        </>
    );
}
