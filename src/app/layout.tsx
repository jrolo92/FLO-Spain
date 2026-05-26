import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// Imports componentes
import Header from "./components/Header";
import Footer from "./components/Footer";
// Import temas claro/oscuro
import { ThemeProvider } from "./components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FLO Spain | Hecho en Ubrique",
  description: "Tienda online de artículos artesanales de piel de Ubrique",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning evita avisos de TS al cambiar clases del html
    <html lang="es" suppressHydrationWarning> 
      <body className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 min-h-screen flex flex-col antialiased transition-colors duration-300">
        <ThemeProvider>
          <Header />
          {/* El flex-grow hace que el contenido ocupe todo el espacio y empuje el footer abajo */}
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </ThemeProvider>       
      </body>
    </html>
  );
}
