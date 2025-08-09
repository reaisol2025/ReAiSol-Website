import { Geist, Geist_Mono,Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScrollProvider from "@/components/smoothScrollProvider";
import Banner from "@/components/Banner";



const geistSans = Outfit({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
 title: " ReAiSol",
  description:
    "Discover ReAiSol's full range of services including custom web and mobile app development, AI-powered applications, e-commerce platforms, and digital marketing solutions.",
  keywords: [
    "AI solutions",
    "Web development",
    "Mobile app development",
    "E-commerce development",
    "Digital marketing",
    "AI chatbot",
    "Machine learning services",
    "ReAiSol services",
    "Software maintenance",
    "Tech support",
    "Business automation",
    "Next.js AI agency"
  ],
};

export default function RootLayout({ children }) {
  return (
        <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        
         <SmoothScrollProvider>
           <div className="bg-white relative">
            <Header />
            <main className="overflow-x-hidden" >{children}</main>
            <div><Banner/></div>
            <Footer />
          </div>
         </SmoothScrollProvider>       
      </body>
    </html>
    
  );
}
