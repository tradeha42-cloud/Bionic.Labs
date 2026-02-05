import './globals.css'

export const metadata = {
  title: 'Bionic.labs - Digital Showcase',
  description: 'Showcasing innovative digital products',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Social meta tags */}
        <meta property="og:title" content="Bionic.labs" />
        <meta property="og:description" content="Digital showcase of innovative apps" />
        <meta property="og:image" content="/og-image.png" />
        <meta property="og:url" content="https://bionic.labs" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className="min-h-screen bg-gray-950 text-white">
        {children}
        
        {/* Safe script for environment detection */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                window.__BIONIC = { 
                  mode: '${process.env.NODE_ENV}', 
                  timestamp: '${new Date().toISOString()}'
                };
                console.log('🚀 Bionic.labs initialized');
              })();
            `
          }}
        />
      </body>
    </html>
  )
}