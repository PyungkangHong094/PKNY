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
  metadataBase: new URL("https://pkny.vercel.app"),
  title: "Wedding Invitation",
  description: "저희 두 사람의 결혼식에 초대합니다.",
  openGraph: {
    title: "Wedding Invitation",
    description: "저희 두 사람의 결혼식에 초대합니다.",
    url: "/",
    siteName: "Wedding Invitation",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 798,
        alt: "Wedding Invitation",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wedding Invitation",
    description: "저희 두 사람의 결혼식에 초대합니다.",
    images: ["/og-image.jpg"],
  },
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
