import type { Metadata } from "next";
import { Outfit, Libre_Caslon_Text } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
    subsets: ["latin"],
    weight: ['400', '500', '600', '700'],
    variable: '--font-outfit'
});

const libreCaslon = Libre_Caslon_Text({
    subsets: ["latin"],
    weight: ['400', '700'],
    variable: '--font-libre-caslon'
});

export const metadata: Metadata = {
    title: "SPACEZ - Offers",
    description: "Book directly with us to get exclusive benefits",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${outfit.className} ${libreCaslon.variable}`}>{children}</body>
        </html>
    );
}
