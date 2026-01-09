# SPACEZ - Offers Page

A modern, responsive offers and coupons page built with Next.js 14, TypeScript, and CSS. This application showcases a mobile-first design for displaying promotional coupons, gift cards, and payment offers.

## Features

- Mobile-first responsive design
- Sticky header with sign-in functionality
- Tab navigation with smooth scroll to sections
- Coupon cards with copy-to-clipboard functionality
- Gift card collection system
- Payment offers display
- Bonus gift cards promotional section
- Bottom navigation with auth toggle
- Toast notifications for user feedback
- Dark mode ready (CSS variables)

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- CSS3 with Custom Properties
- React 18

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/Spacez.git
cd Spacez
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
Spacez/
├── app/
│   ├── globals.css      # Global styles and CSS variables
│   ├── layout.tsx       # Root layout with fonts
│   └── page.tsx         # Main offers page
├── components/
│   ├── Header.tsx       # App header with logo
│   ├── TabNavigation.tsx # Tab navigation component
│   ├── CouponCard.tsx   # Coupon card component
│   ├── GiftCard.tsx     # Gift card component
│   ├── PaymentOffer.tsx # Payment offer component
│   ├── BonusGiftCards.tsx # Bonus section for signed-out users
│   ├── BottomNav.tsx    # Bottom navigation with auth toggle
│   └── Toast.tsx        # Toast notification component
├── public/
│   └── Assets/          # Static assets (logos, icons)
└── Assets/              # Design assets and frames
```

## Design Specifications

### Colors

- Primary Brown: #C16B3E
- Brand Text: #874B2C
- Text Primary: #4B4E4B
- Background Surface: #FDF9F7
- White: #FFFFFF

### Fonts

- Primary: Outfit (Google Fonts)
- Accent: Libre Caslon Text (Google Fonts)

## Build for Production

```bash
npm run build
npm start
```

## Deployment

This project is optimized for deployment on Vercel.

## License

This project is private and proprietary.
