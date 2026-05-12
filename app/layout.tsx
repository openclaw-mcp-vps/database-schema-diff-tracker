import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SchemaDiff — Visual Database Schema Change Tracking',
  description: 'Connect to databases, snapshot schemas, and generate visual diffs with impact analysis and rollback scripts. Built for DBAs and backend developers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5d2905a0-d146-42ad-bddd-9deba736c9f7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
