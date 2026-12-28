import localFont from "next/font/local";

// Fuentes alojadas en el repositorio (src/fonts, licencia SIL OFL): la compilación no
// depende de Google Fonts. Son los archivos variables del subconjunto latino que servía
// Google; next/font exige valores literales, por eso el rango Unicode se repite.
// Las fuentes provisionales ("… Fallback") están en globals.css: las medidas que calcula
// next/font/local son otras y provocarían saltos al cargar.

// Sora → titulares (variable --font-sora)
export const sora = localFont({
  src: "../fonts/sora-latin-variable.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-sora",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Sora Fallback"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Inter → cuerpo (variable --font-inter)
export const inter = localFont({
  src: "../fonts/inter-latin-variable.woff2",
  weight: "300 700",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Inter Fallback"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Clase combinada para aplicar en <html>
export const fontVariables = `${sora.variable} ${inter.variable}`;
