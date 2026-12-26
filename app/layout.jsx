import { Roboto } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { OrchaAntdProvider } from "@/components/orcha-antd-provider"
import { Navbar } from "@/components/landing/Navbar"
import { Footer } from "@/components/ui/footer"
import { CookieConsent } from "@/components/ui/cookie-consent"

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
})

export const metadata = {
  title: "Orcha Solutions Inc. — Engineering Software Built for Scale",
  description:
    "Orcha Solutions Inc. leverages the latest technology stacks to engineer high-performance software that powers and modernizes IT systems from high-scale enterprise platforms to advanced integrations built for the future.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${roboto.variable} dark`} suppressHydrationWarning>
      <body
        className={roboto.className}
        style={{ backgroundColor: "#05020A", color: "#F5F3FF", margin: 0 }}
        suppressHydrationWarning
      >
        <OrchaAntdProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
            <Navbar />
            <div style={{ backgroundColor: "#05020A", minHeight: "100vh" }}>
              {children}
            </div>
            <Footer />
            <CookieConsent />
          </ThemeProvider>
        </OrchaAntdProvider>
      </body>
    </html>
  )
}
