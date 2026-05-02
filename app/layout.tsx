import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { ReactLenis } from "@/components/smooth-scroll"; 

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "Wedding Invitation",
  description: "Invitation to our wedding",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${notoSansKr.variable} antialiased font-sans bg-white`}
      >
        <ReactLenis root>
            <div className="mx-auto max-w-[480px] min-h-screen bg-white shadow-xl">
                 {children}
            </div>
        </ReactLenis>
      </body>
    </html>
  );
}
