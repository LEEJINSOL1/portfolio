# 이진솔 (Jinsol Lee) — 디지털 명함 & 포트폴리오

서버 비용이 전혀 들지 않는(Zero-Server) 정적 빌드 기반 개발자 디지털 명함 및 포트폴리오 사이트입니다.

## 주요 기능
- **디지털 명함 (Bento Hero)**: 원클릭 이메일 복사, **vCard(`.vcf`) 연락처 바로 저장**, **QR 코드 명함 공유 모달**, 다크/라이트 모드 전환
- **스튜디오 목업 에셋**: 프로젝트 스크린샷을 브라우저/모바일 스튜디오 프레임으로 자동 가공 및 WebP 경량화 (`scripts/process-images.mjs`)
- **포트폴리오 케이스 스터디 모달**: 카테고리 필터(`Mobile App`, `Web3 & Fintech`, `B2B & Enterprise`) 및 다중 이미지 갤러리 뷰어

## 내 정보 수정하기
`src/data/portfolio.ts` 파일 상단의 `PROFILE` 객체에서 이메일, GitHub URL, Google Play 스토어 URL, 소개 문구를 수정하면 사이트와 vCard(`.vcf`) 다운로드에 즉시 반영됩니다.

## 로컬 실행 및 빌드
```bash
npm install
npm run dev      # 로컬 개발 서버 실행
npm run build    # dist/ 폴더에 정적 사이트 빌드
```

## 서버비 0원 무료 배포 방법

### 1. Cloudflare Pages (가장 추천 — 상업/외주 목적도 무제한 무료)
1. 이 폴더를 GitHub 저장소에 Push합니다.
2. [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → GitHub 저장소 연결
3. 빌드 설정:
   - Build command: `npm run build`
   - Build output directory: `dist`
4. 배포 완료 후 `*.pages.dev` 무료 도메인 또는 보유한 커스텀 도메인 연결!

### 2. GitHub Pages
1. GitHub 저장소 Settings → Pages → Source를 **GitHub Actions** 또는 `dist` 브랜치로 설정
2. `vite.config.ts`에 `base: './'`가 이미 적용되어 있어 바로 정상 동작합니다.

### 3. Vercel (개인 비상업적 용도 무료)
1. [Vercel](https://vercel.com)에서 GitHub 저장소를 Import하면 Vite 설정을 자동 감지하여 1분 내에 배포됩니다.
