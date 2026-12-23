import { Geist_Mono, Inter } from "next/font/google";

import { Main, MainSection } from "@/components/layout/main";
import MobileNavbar from "@/components/layout/mobile-navbar";
import { AppSidebar } from "@/components/layout/sidebar";
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/toast";
import { HistoryProvider } from "@/hooks/history-provider";
import { TodayCounterProvider } from "@/hooks/today-counter-provider";
import { cn } from "@/lib/utils";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable,
      )}
    >
      <body className="lg:overflow-y-hidden">
        <TodayCounterProvider>
          <HistoryProvider>
            <ThemeProvider>
              <SidebarProvider>
                <AppSidebar />
                <Main>
                  <MobileNavbar />
                  <MainSection>{children}</MainSection>
                  <Toaster />
                </Main>
              </SidebarProvider>
            </ThemeProvider>
          </HistoryProvider>
        </TodayCounterProvider>
      </body>
    </html>
  );
}
