import "../globals.css";

import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
config.autoAddCss = false


// function imageEnv (term) {
//   if (term === 'fiji') {
//     return (
//       [
//         {
//           url: 'https://images.contentstack.io/v3/assets/bltc991c0dda4197336/blt599fac03e71bdd3d/6759f5418ccea88867373259/og-fiji.jpg',
//           width: 3326,
//           height: 1864
//         },
//       ]
//     )
//   }
//   else {
//     return (
//       [
//         {
//           url: 'https://images.contentstack.io/v3/assets/bltc991c0dda4197336/bltb3ad76ad12176db5/6759f541fbbc1d4b81094b1b/og-maldives.jpg',
//           width: 3326,
//           height: 1864
//         },
//       ]
//     )
//   }
  
  
// }

// export const metadata = {
//   title: `${(process.env.CONTENTSTACK_TERM === 'maldives') ? "Red Panda Resort - Maldives" : "Red Panda Resort - Fiji"}`,
//   description: "Contentstack SE Team Demo",
//   openGraph: {
//     images: imageEnv(process.env.CONTENTSTACK_TERM)
//   },
//   twitter: {
//     images: imageEnv(process.env.CONTENTSTACK_TERM)
//   },
// };

export default function RootLayout({ children, params: { locale } }) {
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
