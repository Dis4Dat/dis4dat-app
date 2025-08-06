import { GeistSans } from "geist/font/sans";
import "./globals.css";
import Header from '../components/Header';
import Footer from '../components/Footer';
import VerticalLogo from '../components/VerticalLogo';
import ClientOnly from "@/components/ClientOnly";

const geist = GeistSans;

export const metadata = {
  title: "dis4dat.com",
  description: "A new classifieds site for Nigeria.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <div className="flex flex-col min-h-screen">
          <ClientOnly>
            <Header />
          </ClientOnly>

          {/* This new container holds the columns BELOW the header */}
          <div className="flex flex-1">
            <VerticalLogo />
            <main className="flex flex-grow justify-center">
              {children}
            </main>
          </div>
          
          <Footer />
        </div>
      </body>
    </html>
  );
}