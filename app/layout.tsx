import type { Metadata } from "next";
import { League_Spartan } from "next/font/google";
import "./globals.css";


const leagueSpatan = League_Spartan({
    variable: "--font-league-spartan",
    subsets: ["latin"]
})

export const metadata: Metadata = {
    title: "Job Listings",
    description: "Static Job listings with filters - frontend mentor challenge",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${leagueSpatan.variable}`}
            >
                {children}
            </body>
        </html>
    );
}
