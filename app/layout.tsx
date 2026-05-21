import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'InvoiceTax AI — Auto-categorize contractor invoices for tax deductions',
  description: 'Scan contractor invoices, auto-categorize expenses by tax deduction type, and generate quarterly tax reports. Built for freelancers earning $50k+.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2a02c2fa-e675-4f21-8bba-4d7a4227074c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
