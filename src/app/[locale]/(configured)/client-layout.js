"use client";

import '../../globals.css';

import {
  useEffect,
  useState,
} from 'react';

import {
  Cinzel,
  Cormorant,
  Inter,
  Montserrat,
  Open_Sans,
  Playfair_Display,
  Poppins,
  Raleway,
  Roboto,
  Rokkitt,
  Spectral,
} from 'next/font/google';
import Script from 'next/script';
import { usePathname } from 'next/navigation'
import { LyticsTracking } from '@/lib/lyticsTracking';
import LyticsExtension from "@/components/lyticsExtension";
import { PersonalizeProvider } from '../../../lib/personalize.context';

const inter = Inter({ subsets: ["latin"] });

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["100", "300", "400", "500", "700", "900"],
});

const playfair_display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-monteserrat",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const open_sans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-opensans",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const spectral = Spectral({
  subsets: ["latin"],
  variable: "--font-spectral",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

const rokkitt = Rokkitt({
  subsets: ["latin"],
  variable: "--font-rokkitt",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const cormorant = Cormorant({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
});



export default function ClientLayout({ children, params: { locale } }) {
  const [config, setConfig] = useState({});
  const pathname = usePathname();

  const getContent = async () => {
    fetch(`https://${process.env.CONTENTSTACK_CDN_HOST}/v3/content_types/config/entries`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        api_key: process.env.CONTENTSTACK_API_KEY,
        access_token: process.env.CONTENTSTACK_DELIVERY_TOKEN,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setConfig(data?.entries?.[0]);
      });
  };

  useEffect(() => {
    getContent();
  }, []);

  

  function fontPicker(block) {
    if (block == "Poppins") {
      return "var(--font-poppins)";
    }
    else if (block == "Cinzel") {
      return "var(--font-cinzel)";
    }
    else if (block == "Roboto") {
      return "var(--font-roboto)";
    }
    else if (block == "Playfair_Display") {
      return "var(--font-playfair)";
    }
    else if (block == "Montserrat") {
      return "var(--font-monteserrat)";
    }
    else if (block == "Raleway") {
      return "var(--font-raleway)";
    }
    else if (block == "Open_Sans") {
      return "var(--font-opensans)";
    }
    else if (block == "Spectral") {
      return "var(--font-spectral)";
    }
    else if (block == "Rokkitt") {
      return "var(--font-rokkitt)";
    }
    else if (block == "Cormorant") {
      return "var(--font-cormorant)";
    }
  }

  return (
    <html lang={locale}>
      {/* <LyticsTracking key="noalerts"></LyticsTracking> */}
      <Script src="https://kit.fontawesome.com/d480817398.js" crossorigin="anonymous"></Script>

      {config && <style jsx global>{`
        h1,
        h2,
        h3 {
          font-family: ${fontPicker(config.header_font)};
        }

        .button,
        button {
          font-family: ${fontPicker(config.button_font)};
        }

        .font-paragraph {
          font-family: ${fontPicker(config.paragraph_font)}!important;
        }
      `}</style>}
      <body
        className={`${inter.variable} ${poppins.variable} ${cinzel.variable} ${montserrat.variable} ${playfair_display.variable} ${roboto.variable} ${raleway.variable} ${open_sans.variable} ${spectral.variable} ${rokkitt.variable} ${cormorant.variable}`}
      >
        <PersonalizeProvider>
          <LyticsTracking key={pathname}></LyticsTracking>
          {children}
          <LyticsExtension></LyticsExtension>
        </PersonalizeProvider>
      </body>
    </html>
  );
}
