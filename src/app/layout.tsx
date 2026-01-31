import type { Metadata } from 'next'
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { Toaster } from 'sonner'
import theme from '@/theme/theme'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cashflow Assistant',
  description: 'Digital banker companion for the Cashflow board game',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <Toaster
              position="top-center"
              toastOptions={{
                style: {
                  fontFamily: '"Roboto", sans-serif',
                },
              }}
              richColors
              expand
            />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  )
}
