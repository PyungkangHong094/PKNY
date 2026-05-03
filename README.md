# PKNY · Mobile Wedding Invitation

P&L 결혼식 모바일 청첩장. 봉투(Envelope) 인트로 → 나비(Butterfly) 히어로 → 본문(인사말 · 갤러리 · 식순 · 오시는 길 · RSVP · 마음 전하기 · 공유)로 이어지는 싱글 페이지 청첩장입니다.

🔗 **Live**: https://pkny.vercel.app

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19** · **TypeScript 5**
- **Tailwind CSS v4** (`@tailwindcss/postcss`)
- **GSAP** · **Framer Motion** · **Lenis** (스무스 스크롤)
- **lucide-react** (아이콘)

## Getting Started

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인.

빌드/실행:

```bash
npm run build
npm start
npm run lint
```

## Project Structure

```
app/
  api/rsvp/route.ts      # RSVP POST 엔드포인트 (Google Sheet 연동 자리)
  layout.tsx             # 루트 레이아웃 + OG/Twitter 메타데이터
  page.tsx               # 섹션 조립
  globals.css            # Tailwind v4 + 커스텀 keyframes
components/
  landing/
    EnvelopeIntro.tsx    # 풀스크린 봉투 + SVG PBR 왁스 씰 (인트로)
    ButterflyIntro.tsx   # 봉투 오픈 후 첫 화면
  invitation/
    InvitationGreeting.tsx  · InvitationGallery.tsx
    InvitationInfo.tsx      · InvitationLocation.tsx
    InvitationRSVP.tsx      · InvitationMoneyGift.tsx
    InvitationShare.tsx     · InvitationFooter.tsx
  ui/                    # button, card, input, section
  smooth-scroll.tsx      # Lenis wrapper
public/
  og-image.jpg           # 카톡/트위터 공유용 1200×798 이미지
```

## Sections

`app/page.tsx`에서 순서대로 조립됩니다.

1. **Envelope Intro** — 봉투 씰을 터치하면 상단 플랩이 열리며 본문으로 진입
2. **Butterfly Intro / Hero**
3. **Greeting** — 인사말
4. **Gallery** — 결혼사진
5. **Info** — 일시 · 장소
6. **Location** — 지도 · 교통
7. **RSVP** — 참석 의사 (식사 여부 · 인원)
8. **Money Gift** — 마음 전하기 (계좌)
9. **Share** — 카카오톡 공유
10. **Footer**

## Envelope Intro 디테일

봉투 씰은 SVG로 그린 사실적인 왁스 스탬프입니다.

- `feDiffuseLighting` + `feSpecularLighting` 결합한 PBR 스타일 머티리얼
- `feTurbulence` + `feDisplacementMap`으로 표면 미세 변위
- 비대칭 유기적 베지어 패스 + 외곽 드립 방울 7개
- 압인(recess) 깊이 그림자 + 8방향 도트 장식 + 양각된 P&L 모노그램
- 딥 안티크 브론즈 컬러 (6단 라디얼 그라데이션)

## RSVP API

`POST /api/rsvp` — 현재는 콘솔 로그 + 모의 응답. 실제 연동 시 `app/api/rsvp/route.ts`의 `GOOGLE_SHEET_API_URL`에 Apps Script 웹앱 URL 넣고 주석 처리된 `fetch` 블록을 활성화하면 됩니다.

요청 바디:

```ts
{ name: string; side: "groom" | "bride"; meal: boolean; count: number; privacy: boolean }
```

## OG / Share Preview

`app/layout.tsx`의 `metadata.openGraph`/`twitter`가 카톡 · 트위터 미리보기를 제어합니다. 이미지는 `public/og-image.jpg` (1200×798, JPEG ~100KB).

이미지 교체 후 카톡 캐시가 안 풀리면 https://developers.kakao.com/tool/clear/og 에서 URL 초기화.

## Deployment

Vercel에 자동 배포(main 브랜치 push). `metadataBase`는 `https://pkny.vercel.app`로 고정.
