import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { Roboto } from 'next/font/google'
import { ThemeProvider } from "@mui/material/styles";
import appTheme from "@/theme";
import CustomStoreProvider from "./CustomStoreProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Digital Space Capital Staff E-ID Card",
  description: "An E-ID for staffs of Digital Space Capital generated for staffs",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased ${roboto.className}`}
    >
      <body className="min-h-full flex flex-col justify-center items-center">
        <CustomStoreProvider>
          <AppRouterCacheProvider options={{key : 'css'}}>
          <ThemeProvider theme={appTheme}>
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
        </CustomStoreProvider>
      </body>
    </html>
  );
}
