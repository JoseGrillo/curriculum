import "./global.css";
import type { Metadata } from "next";
import { Poppins, Merriweather, Oswald } from "next/font/google";
import SidebarWrapper from "./component/sidebar-wrapper";
import Topbar from "./component/topbar";

const poppins = Poppins({ 
  weight: ['400', '700'], 
  subsets: ['latin'], 
  display: 'swap',
  variable: '--font-poppins'
});

const merriweather = Merriweather({ 
  weight: ['400', '700'], 
  subsets: ['latin'], 
  display: 'swap',
  variable: '--font-merriweather'
});

const oswald = Oswald({ 
  weight: ['400', '700'], 
  subsets: ['latin'], 
  display: 'swap',
  variable: '--font-oswald'
});

export const metadata: Metadata = {
  title: "Jose Grillo",
  description:
    "Como desarrollador Full Stack, Jose Grillo tiene experiencia en el desarrollo de aplicaciones web completas, desde el lado del cliente hasta el lado del servidor. Jose Grillo es capaz de trabajar con múltiples frameworks y lenguajes de programación para cumplir con los requisitos del proyecto. Sus habilidades incluyen la implementación de bases de datos, la construcción de interfaces de usuario interactivas y la solución de problemas técnicos tanto en el lado del cliente como en el del servidor",
};

{/* <meta
  name="google-site-verification"
  content="67dW8fkF0qzhLWdLgAQqp5C2WrWpmGV3nYUYhgiWFAU"
/>; */
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${poppins.variable} ${merriweather.variable} ${oswald.variable}`}>
      <head />

      <body
        className="flex flex-col sm:flex-row bg-[#305378] antialiased"
        //  bg-[#61add3]
      >
        <Topbar />
        <SidebarWrapper />
        <main className=" grow-full p-4 pt-20 sm:pt-4 w-full sm:basis-2/3  ml-auto ">
          {children}
        </main>
      </body>
    </html>
  );
}

