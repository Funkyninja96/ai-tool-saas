import "./globals.css";

export const metadata = {
  title: 'AI Tool Finder',
  description: 'Find the perfect AI tool',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}