import type { Metadata } from 'next'
import { League_Spartan } from 'next/font/google'
import './globals.css'
import { Sidebar } from '@/components/modules'

const leagueSpartan = League_Spartan({
  subsets: ['latin'],
  variable: '--font-league-spartan',
})

export const metadata: Metadata = {
  title: 'Invoice App',
  description: 'Manage your invoices',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' className='dark'>
      <body
        className={`${leagueSpartan.variable} bg-background min-h-screen font-sans antialiased md:flex`}
      >
        <Sidebar />
        <main className='flex-1 overflow-y-auto'>{children}</main>
      </body>
    </html>
  )
}
