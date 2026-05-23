import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Remote Work Tax Tracker — Multi-State Tax Compliance',
  description: 'Track work location days, calculate state tax obligations, and generate compliance reports for remote workers crossing state lines.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1b8b8316-7030-4b59-81fa-d8036c5c4502"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
