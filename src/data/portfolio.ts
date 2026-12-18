export type ProjectCategory = 'all' | 'mobile' | 'web3' | 'enterprise';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  period: string;
  role: string;
  coverImage: string;
  galleryImages: { src: string; caption: string }[];
  summary: string;
  highlights: string[];
  techStack: string[];
  badge?: string;
  metrics?: string;
}

/**
 * 명함 및 프로필 기본 정보
 * 아래 항목을 본인 실제 정보로 수정하면 사이트 전체 및 vCard(.vcf) 다운로드에 즉시 반영됩니다.
 */
export const PROFILE = {
  nameKo: '이진솔',
  nameEn: 'Jinsol Lee',
  title: 'Full-Stack & Mobile App Developer',
  tagline: '아이디어를 실제 출시로 연결하는 풀스택 개발자',
  bio: 'Android, iOS 앱 개발과 마켓 출시, 웹사이트와 플랫폼 개발 등 기획/개발/배포 전 과정을 직접 수행합니다.',
  location: 'Ansan-si, South Korea',
  businessNumber: '582-70-00693',
  availability: '프로젝트 협업 & 외주 문의 가능',
  email: 'soll080345@gmail.com',
  phone: '010-9989-8442',
  githubUrl: 'https://github.com/LEEJINSOL1',
  googlePlayUrl: 'https://play.google.com/store/apps',
  websiteUrl: 'https://leejinsol1.github.io/portfolio/',
  stats: [
    { label: '크몽 계약건수', value: '15건+' },
    { label: '구축 프로덕트', value: '8+' },
    { label: 'Google Play 앱', value: '3종+' },
    { label: '웹 · Web3 · B2B', value: '5종+' },
  ],
};

export const TECH_STACKS = [
  {
    group: 'Mobile & Cross-Platform',
    items: ['Flutter', 'Android (Kotlin)', 'Wear OS', 'Google Play Console'],
  },
  {
    group: 'Frontend & UI',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Astro'],
  },
  {
    group: 'Backend & AI',
    items: ['Node.js', 'Python', 'REST / WebSocket', 'Vision AI', 'PostgreSQL'],
  },
  {
    group: 'Web3 & Infra',
    items: ['Solidity / EVM', 'DID (Decentralized ID)', 'Orderbook Engine', 'Cloudflare / Vercel'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mirae-enterprise',
    title: '기업 홈페이지',
    subtitle: '건설장비(고소작업대·리프트카) 임대 및 판매 전문 B2B 기업 플랫폼',
    category: 'enterprise',
    categoryLabel: 'B2B · Enterprise Web',
    period: '기업 웹사이트 구축',
    role: '기업 웹 기획 · 반응형 프론트엔드 · 구축',
    coverImage: './projects/cover-mirae.webp',
    galleryImages: [
      { src: './projects/raw-mirae-1.webp', caption: '기업 메인 페이지 — 장비 카탈로그, 공지사항 및 빠른 견적문의 섹션' },
    ],
    badge: 'B2B Enterprise',
    metrics: '장비 카탈로그 · 견적 문의',
    summary:
      '건설현장용 고소작업대 및 리프트카 임대·판매 전문 기업의 브랜드 신뢰도를 높이고, 고객이 장비 제원 확인부터 전화·온라인 견적 문의까지 빠르게 이어갈 수 있도록 구축한 기업 홈페이지입니다.',
    highlights: [
      '배터리 수직 고소작업대 등 주력 장비 스펙(작업 높이·특징) 슬라이드 카탈로그',
      '회사소개 · 장비소개 · 갤러리 · 쇼핑몰 · 고객센터 메뉴 및 공지사항 게시판 연동',
      'B2B 고객의 즉각적인 문의를 유도하는 직관적 연락처 배너 및 견적문의 동선 설계',
    ],
    techStack: ['HTML / CSS / JS', 'Responsive Web', 'SEO Optimization', 'B2B UI'],
  },
  {
    id: 'helpcar-platform',
    title: '해결차 (헬프카) 차량 서비스 플랫폼',
    subtitle: '긴급출동·견인·차량탁송·사고견적 원스톱 모빌리티 앱',
    category: 'mobile',
    categoryLabel: 'Mobile Platform',
    period: '플랫폼 구축',
    role: '모바일 앱 UI/UX 및 서비스 아키텍처 개발',
    coverImage: './projects/cover-helpcar.webp',
    galleryImages: [
      { src: './projects/raw-helpcar-1.webp', caption: '메인 홈 — 긴급출동, 차량탁송, 사고차량 견적, 내 차 시세 서비스 허브' },
      { src: './projects/raw-helpcar-2.webp', caption: '차주·업체·소속기사·법인 운전자 다중 회원 체계 및 이용 내역 관리' },
    ],
    badge: 'Mobility O2O',
    metrics: '7대 핵심 차량 서비스 통합',
    summary:
      '견인·구난 법정요금 투명화(초과분 120% 보상)를 내세운 차량 종합 O2O 플랫폼으로, 비회원 빠른 접수부터 개인·법인 차주, 견인 기사, 업체까지 아우르는 서비스 앱입니다.',
    highlights: [
      '긴급출동, 상담요청, 차량탁송, 사고차량 견적, 내 차/폐차 시세, 사고신고 7종 서비스 통합',
      '비회원 간편 접수 및 개인·법인 차주 / 업체 / 소속기사 / 할부 상담사 권한별 회원가입',
      '공지사항 배너, 이용 가이드, 출동·견적 실시간 이용 내역 트래킹 UI 구현',
    ],
    techStack: ['Mobile App', 'O2O Matching', 'Multi-Role Auth', 'Real-time Dispatch'],
  },
  {
    id: 'ai-price-scanner',
    title: '방구석 감정단 : AI 가격 스캐너',
    subtitle: 'AI 사물 인식 기반 실시간 중고 시세·가치 감정 모바일 앱',
    category: 'mobile',
    categoryLabel: 'Mobile App · AI',
    period: 'Google Play 출시',
    role: '1인 기획 · 풀스택 · 스토어 출시',
    coverImage: './projects/cover-ai-scanner.webp',
    galleryImages: [
      { src: './projects/raw-ai-1.webp', caption: '내 방 보물창고 — 누적 감정 가치 및 등급별(SSR/S/A) 자산 관리 UI' },
      { src: './projects/raw-ai-2.webp', caption: 'Google Play 스토어 등록 화면 및 다국어·실시간 환율 시세 기능' },
    ],
    badge: 'Google Play 출시',
    metrics: '실시간 4개국어 · 환율 연동',
    summary:
      '카메라 촬영만으로 물품의 모델명과 상태를 AI가 2단계 정밀 분석해 정품·중고 시세를 즉시 산출하고, 개인 자산(‘보물창고’)으로 누적 관리할 수 있는 모바일 애플리케이션입니다.',
    highlights: [
      '전체 샷 + 제품명 샷 2단계 정밀 촬영 파이프라인으로 AI 인식 정확도 극대화',
      '한국어·영어·일본어·중국어 다국어 및 실시간 환율 기반 글로벌 마켓 시세 비교',
      '감정 결과를 SSR / S / A 등급 카드로 분류하여 총 자산 가치 트래킹',
    ],
    techStack: ['Mobile App', 'Vision AI', 'Exchange Rate API', 'Google Play'],
  },
  {
    id: 'all-docs-editor',
    title: '모든 문서 뷰어 및 편집기',
    subtitle: 'HWP·HWPX·PDF·Office 통합 열람, 필기 및 포맷 변환 앱',
    category: 'mobile',
    categoryLabel: 'Mobile App · Utility',
    period: 'Google Play 출시',
    role: '1인 기획 · 문서 엔진 연동 · 출시',
    coverImage: './projects/cover-all-docs.webp',
    galleryImages: [
      { src: './projects/raw-docs-1.webp', caption: 'HWP ↔ HWPX, PPTX → PPT 원터치 포맷 변환 UI' },
      { src: './projects/raw-docs-3.webp', caption: 'Google Play 스토어 화면 — PDF 필기, 문서 스캔 및 형식별 탐색' },
    ],
    badge: 'Google Play 출시',
    metrics: 'HWP·PDF·MS Office 통합',
    summary:
      '모바일 환경에서 다루기 까다로운 한글(HWP/HWPX) 문서를 포함해 PDF, Word, Excel, PowerPoint를 한곳에서 열고, 포맷 변환·PDF 필기·종이 문서 스캔까지 지원하는 올인원 문서 유틸리티입니다.',
    highlights: [
      'HWP ↔ HWPX 양방향 변환 및 PPTX → PPT 등 문서 포맷 자동 변환·저장',
      'PDF 열람 중 텍스트 추가 및 자유 필기(주석) 사본 저장 기능',
      '카메라 촬영 및 갤러리 이미지를 즉시 PDF로 변환하는 문서 스캐너 탑재',
    ],
    techStack: ['Mobile App', 'Document Parser', 'PDF Rendering', 'OCR / Scan'],
  },
  {
    id: 'watch-stock-manager',
    title: '워치 주식 매니저',
    subtitle: '스마트워치(Wear OS) 실시간 연동 국내·해외 주식 포트폴리오 앱',
    category: 'mobile',
    categoryLabel: 'Mobile & Wearable',
    period: 'Google Play 출시',
    role: '1인 기획 · 모바일/워치 개발 · 출시',
    coverImage: './projects/cover-watch-stock.webp',
    galleryImages: [
      { src: './projects/raw-stock-2.webp', caption: '국내·해외 주식 통합 포트폴리오 및 실시간 손익(P/L) 트래킹' },
      { src: './projects/raw-stock-1.webp', caption: 'Google Play 스토어 페이지 (100+ 다운로드) 및 다크/라이트 테마' },
    ],
    badge: '100+ 다운로드',
    metrics: 'Wear OS 실시간 동기화',
    summary:
      '국내 주식과 미국(해외) 주식을 한눈에 관리하고, 30초 자동 갱신 데이터를 스마트워치로 즉시 동기화하여 손목 위에서 실시간 평가금과 수익률을 확인할 수 있는 앱입니다.',
    highlights: [
      '국내(KRW) / 해외(USD) 계좌 분리 뷰 및 총 평가금·매입금·수익률(P/L) 실시간 계산',
      'Google / Naver 소셜 로그인 및 인앱 구독(Premium Plan) 결제 연동',
      '스마트워치(Wear OS) 컴패니언 데이터 레이어 동기화 및 다크 모드 지원',
    ],
    techStack: ['Android / Flutter', 'Wear OS', 'OAuth 2.0', 'In-App Billing'],
  },
  {
    id: 'flopdid-network',
    title: 'FlopDID 기반 실시간 네트워크 (Technocore)',
    subtitle: '탈중앙화 신원(DID) 서명 검증 및 실시간 공개 방 웹 플랫폼',
    category: 'web3',
    categoryLabel: 'Web3 · DID Platform',
    period: '웹 플랫폼 구축',
    role: '프론트엔드 & DID 클라이언트 서명 아키텍처',
    coverImage: './projects/cover-flopdid.webp',
    galleryImages: [
      { src: './projects/raw-flopdid-1.webp', caption: 'Technocore 실시간 공개 네트워크 — DID 잠금 해제 및 암호화 서명 피드' },
    ],
    badge: 'Decentralized ID',
    metrics: 'Zero-Server Key Custody',
    summary:
      '중앙 서버에 개인키를 맡기지 않고 기기 내 보관된 DID(탈중앙화 신원)의 암호를 해제해, 공개 방(/lobby, /technocore 등)에서 위변조 불가능한 서명 메시지를 게시·검증하는 Web3 소셜 네트워크입니다.',
    highlights: [
      '기기 로컬 스토리지 기반 DID 키 잠금/해제 및 클라이언트 측 전자서명(DID SIGNED) 검증',
      '실시간 공개 방 탐색, 채널별(/lobby, /meta 등) 피드 및 시퀀스 번호 기반 무결성 표시',
      '직관적인 3단 대시보드(네비게이션 · 실시간 피드 · 내 DID 상태 패널) 설계',
    ],
    techStack: ['React / Next.js', 'TypeScript', 'DID Cryptography', 'Tailwind CSS'],
  },
  {
    id: 'tethermonster',
    title: '테더몬스터 (tetherMonster)',
    subtitle: '글로벌 거래소 공식 제휴 실시간 USDT 수수료 환급 플랫폼',
    category: 'web3',
    categoryLabel: 'Fintech · Crypto',
    period: '웹 서비스 구축',
    role: '풀스택 웹 개발 & 실시간 정산 대시보드',
    coverImage: './projects/cover-tethermonster.webp',
    galleryImages: [
      { src: './projects/raw-tether-1.webp', caption: '테더몬스터 메인 랜딩 — 거래소 공식 제휴 안내 및 페이백 예상 계산기 배너' },
      { src: './projects/raw-tether-2.webp', caption: '실시간 USDT 자동출금 현황 테이블 (OKX, Bybit, Gate, Bitget)' },
    ],
    badge: 'Fintech Platform',
    metrics: '실시간 USDT 자동출금',
    summary:
      'OKX, Bybit, Gate, Bitget 등 글로벌 거래소와의 공식 파트너십을 기반으로 트레이더의 거래 수수료를 실시간 집계하고 USDT로 자동 환급·출금해 주는 핀테크 웹 플랫폼입니다.',
    highlights: [
      '거래소 UID 연동 및 실시간 출금 신청/완료 내역(USDT) 투명 공개 대시보드',
      '신규 사용자를 위한 월 평균 페이백 시뮬레이터(‘페이백 테스트’) 및 모의투자 섹션',
      '다크 모드 최적화 및 다국어(한/영) 전환 지원 반응형 UI',
    ],
    techStack: ['Next.js', 'TypeScript', 'Exchange API', 'Real-time Dashboard'],
  },
  {
    id: 'onchain-matching-engine',
    title: '온체인 거래 매칭 엔진 (DEX)',
    subtitle: '실시간 오더북 · 본딩 커브 토큰 발행 · 온체인 체결 트레이딩 터미널',
    category: 'web3',
    categoryLabel: 'Web3 · Trading Engine',
    period: '트레이딩 웹 앱 구축',
    role: '트레이딩 UI & 온체인 매칭 연동 개발',
    coverImage: './projects/cover-onchain-dex.webp',
    galleryImages: [
      { src: './projects/raw-dex-1.webp', caption: '실시간 캔들 차트, 호가창(Order Book), 토큰 발행 및 체결 내역 터미널' },
    ],
    badge: 'DeFi / DEX',
    metrics: 'BNB · ETH · SOL 멀티체인',
    summary:
      '중앙화 거래소 수준의 고밀도 오더북(Order Book) UI와 본딩 커브(Bonding Curve) 기반 토큰 생성, 지갑 연동 매수/매도 주문을 단일 트레이딩 터미널에 구현한 탈중앙화 거래소 플랫폼입니다.',
    highlights: [
      '호가창(매수/매도 Depth), 실시간 가격 차트, 최근 체결 트랜잭션(Trades) 고성능 렌더링',
      'BNB · ETH · SOL 네트워크 필터링 및 실시간 마켓 심볼 검색/정렬',
      '지갑 연결(Connect Wallet) 기반 즉시 토큰 발행(Create Token) 및 Limit/Market 주문 인터페이스',
    ],
    techStack: ['React', 'Web3 / Wallet Connect', 'WebSocket', 'TradingView / Chart'],
  },
];
