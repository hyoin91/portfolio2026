/* 이미지는 문자열 경로가 아니라 import로 가져온다 — Vite가 해시 붙은 실제 경로로 바꿔준다 */
import ddoksobiIntroLeft from "../assets/images/projects/ddoksobi/intro/intro-left.jpg";
import ddoksobiIntroRight from "../assets/images/projects/ddoksobi/intro/intro-right.jpg";
import ddoksobiPriceGraph from "../assets/images/projects/ddoksobi/features/price-graph.jpg";
import ddoksobiAlertSetting from "../assets/images/projects/ddoksobi/features/alert-setting.jpg";
import ddoksobiWishlistFolder from "../assets/images/projects/ddoksobi/features/wishlist-folder.jpg";
import ddoksobiLogo from "../assets/images/projects/ddoksobi/logo.png";
import sacLogo from "../assets/images/projects/sac/logo.svg";
import sacWireframeA from "../assets/images/projects/sac/wireframes/wireframe-a.png";
import sacWireframeB from "../assets/images/projects/sac/wireframes/wireframe-b.png";
import sacWireframeC from "../assets/images/projects/sac/wireframes/wireframe-c.png";
import sacDesignA from "../assets/images/projects/sac/designs/design-a.jpg";
import sacDesignB from "../assets/images/projects/sac/designs/design-b.png";
import sacDesignFinal from "../assets/images/projects/sac/designs/design-final.jpg";
import sacDesignFinalMobile from "../assets/images/projects/sac/designs/design-final-mobile.jpg";
import nmfLogo from "../assets/images/projects/nmf/logo.svg";
import nmfDesignFinal from "../assets/images/projects/nmf/designs/design-final.jpg";
import nmfDesignFinalMobile from "../assets/images/projects/nmf/designs/design-final-mobile.jpg";
import nmfWaCertificate from "../assets/images/projects/nmf/wa-certificate.jpg";
import iceDesignA from "../assets/images/projects/ice/designs/design-a.jpg";
import iceDesignB from "../assets/images/projects/ice/designs/design-b.jpg";
import iceDesignFinal from "../assets/images/projects/ice/designs/design-final.jpg";
import iceDesignFinalMobile from "../assets/images/projects/ice/designs/design-final-mobile.jpg";
import iceLogo from "../assets/images/projects/ice/logo.svg";
import estimateLogo from "../assets/images/projects/incheon-estimate/logo.svg";
import estimateDesignFinal from "../assets/images/projects/incheon-estimate/designs/design-final.jpg";
import estimateDesignFinalMobile from "../assets/images/projects/incheon-estimate/designs/design-final-mobile.jpg";
import { getTroubleshootings } from "./troubleshootings/index.js";

export const ROLE_LABELS={
  frontend: "Front",
  design: "Design",
  publishing: "Publishing",
}
export const projects = [
  {
    id: "ddoksobi",
    name: "똑소비",
    summary: "최저가 알림 서비스",
    roles: ["frontend", "publishing", "design"],
    /* 역할별 기여도(%) — 숫자로 저장하고 화면에서 "%"를 붙인다.
       키는 roles와 같은 소문자 코드여야 ROLE_LABELS가 맞물린다 */
    contribution: { frontend: 100, publishing: 100, design: 100 },
    year: "2026",
    period: "2026.08 - 2026.11",
    description:
      "상품의 최저가 알림과 찜 관리를 제공하는 React 기반 소비 관리 서비스입니다.",
    /* 상세 개요에만 덧붙는 문장 — description은 메인 Featured Project 카드와 같이 쓰므로 짧게 유지 */
    overviewNote:
      "앱이 웹을 WebView로 띄우는 하이브리드 구조의 2인 프로젝트로, 웹의 디자인부터 프론트엔드 개발까지 맡았습니다.",
    stack: ["React", "styled-components", "Vite", "Design Tokens"],
    /* 개요 오른쪽 QR. null이면 «QR 준비 중» 자리만 잡고, 키가 아예 없으면 안 나온다.
      준비되면 이미지를 import해서 qr: ddoksobiQr 처럼 넣는다 */
    qr: null,
    qrCaption: "모바일에서 열기",
    /* 개요 이미지 — 한 장을 좌우로 나눈 그림이라 순서대로 틈 없이 붙인다.
     없으면 개요가 글만 나온다 */
    introImages: [ddoksobiIntroLeft, ddoksobiIntroRight],
    /* 목록(Latest Updates·Recently Project) 앞에 붙는 작은 로고. 없으면 색 네모 */
    logo: ddoksobiLogo,
    /* title = 대시보드·상세 공통 제목
       summary = 상세 카드의 한 줄 요약(«뭔지») / points = 구현 포인트 2개(«어떻게», 짧게)
       date = 포트폴리오에 올린 날(YYYY-MM-DD) — Latest Updates 가 이 값으로 정렬한다 */
    features: [
      {
        title: "할인율 조건으로 최저가 알림 받기",
        summary: "상품마다 할인율·재입고·최저가 알림을 켜고 끈다",
        points: ["5% 단위 슬라이더로 할인율 설정", "낙관적 업데이트로 누르는 즉시 반영"],
        icon: "alert",
        image: ddoksobiAlertSetting,
        date: "2026-10-19",
      },
      {
        title: "드래그 앤 드롭으로 찜 상품 폴더 정리",
        summary: "찜한 상품을 폴더로 묶고 끌어서 정리한다",
        points: ["놓일 위치를 미리 표시", "삭제는 5초 뒤 서버에 반영 — 그 사이 되돌리기(Undo)"],
        icon: "organize",
        image: ddoksobiWishlistFolder,
        date: "2026-10-19",
      },
      {
        title: "기간별 가격 변동 그래프",
        summary: "1·2·3개월 가격 흐름과 최고·평균·최저가를 본다",
        points: ["빈 날짜를 채워 실제 흐름대로 표시", "작은 변동이 과장되지 않게 세로축 보정"],
        icon: "chart",
        image: ddoksobiPriceGraph,
        date: "2026-10-19",
      },
      {
        title: "공유 링크 · 앱(WebView) 연동",
        summary: "로그인 없이 공유받은 상품의 가격을 본다",
        points: ["앱은 기본 공유창, 브라우저는 링크 복사", "익명 요청으로 불필요한 계정 생성 방지"],
        icon: "share",
        date: "2026-10-19",
      },
    ],
  },
  {
    id: "museum",
    name: "박물관문화재단",
    logo:nmfLogo,
    summary: "리뉴얼/웹접근성",
    /* 인증 태그 — 역할(roles)과 별개. 있으면 카드·상세 상단에 CertBadge로 나온다 */
    certification: "WA 인증",
    roles: ["publishing","design"],
    contribution: { publishing: 100, design: 50 },
    year: "2025",
    period: "2024.12 - 2025.02",
    description: "국립박물관문화재단 홈페이지 메인 리뉴얼에서 디자인과 퍼블리싱을 맡아, 웹접근성 품질인증(WA 인증마크)을 획득했습니다.",
    overviewNote: "인증 심사 기준에 맞춰 마크업을 구성해 2025년 8월 정보통신접근성 품질인증을 받았습니다.",
    stack: ["HTML", "CSS" , "jQuery","figma"],
    features: [],
    capabilities: [
      {
        area: "웹접근성",
        badge: "default",
        title: "WA 웹접근성 품질인증 획득",
        detail: "인증 심사 기준에 맞춘 마크업 구성 · 한국웹접근성인증평가원 제2025-1079호 (2025.08)",
        imageGroups: [
          {
            label: "인증서",
            /* 인증서는 아래쪽 발급기관·직인까지 보여야 해서 잘라내지 않는다 */
            crop: false,
            images: [{ src: nmfWaCertificate, caption: "정보통신접근성 품질인증서" }],
          },
        ],
      },
      {
        area: "퍼블리싱",
        badge: "publishing",
        title: "반응형 웹 구현",
        detail: "HTML, CSS, jQuery 기반 PC·모바일 대응",
      },
      {
        area: "디자인",
        badge: "design",
        title: "메인 페이지 디자인 참여",
        detail: "메인 페이지 디자인 시안 제작, 기관 피드백 반영",
      },
    ],
    /* 개요에 들어가는 최종 시안 — PC·모바일을 나란히, 세로로 긴 페이지라 각각 상자 안에서 스크롤한다.
       mobile이 없으면 PC만 꽉 차게 나온다 */
    finalDesign: {
      pc: { src: nmfDesignFinal, alt: "박물관문화재단 메인 페이지 최종 디자인 시안 (PC)" },
      mobile: { src: nmfDesignFinalMobile, alt: "박물관문화재단 메인 페이지 최종 디자인 시안 (모바일)" },
      note: "* 제작 당시 시안 기준이며, 현재 사이트는 이후 운영 과정에서 일부 변경되었습니다.",
    },
  },
  {
    id: "sac",
    name: "예술의전당",
    logo: sacLogo,
    summary: "리뉴얼",
    roles: ["publishing","design"],
    contribution: { publishing: 100 ,design:100},
    year: "2023",
    period: "2023.08 - 2023.11",
    description: "예술의전당 웹사이트 리뉴얼 프로젝트로, 메인 페이지의 디자인 및 퍼블리싱과 공연 예매 페이지 운영 업무를 담당했습니다.",
    overviewNote:"",
    stack: ["HTML", "CSS", "jQuery","figma"],
    features: [],
    /* 핵심 역량 — 디자인·퍼블리싱 프로젝트용. 영역마다 title(무엇을) 한 줄 + detail(세부) 한 줄.
       어느 프로젝트에나 붙는 일반론은 쓰지 않는다.
       badge = 영역 배지 색(Badge variant: frontend/publishing/design)
       imageGroups = 아래 썸네일 묶음 { label, images }. 묶음별로 이름이 붙고 나란히 놓인다.
       (클릭하면 원본이 새 탭으로 열림) 없으면 글만 나온다 */
    capabilities: [
      {
        area: "디자인",
        badge: "design",
        title: "레이아웃 기획 및 시각적 구성",
        detail: "와이어프레임 제안, 디자인 시안 제작, 기관 피드백 반영",
        imageGroups: [
          {
            label: "와이어프레임",
            images: [
              { src: sacWireframeA, caption: "A안" },
              { src: sacWireframeB, caption: "B안" },
              { src: sacWireframeC, caption: "C안" },
            ],
          },
          {
            label: "디자인 시안",
            images: [
              { src: sacDesignA, caption: "시안 A" },
              { src: sacDesignB, caption: "시안 B" },
              { src: sacDesignFinal, caption: "최종 시안" },
            ],
          },
        ],
      },
      {
        area: "퍼블리싱",
        badge: "publishing",
        title: "반응형 웹 구현",
        detail: "HTML, CSS, jQuery 기반 PC·모바일 대응",
      },
      {
        area: "실무 경험",
        badge: "frontend",
        title: "기관 협업 및 운영 유지보수",
        detail: "클라이언트 피드백 반영, 공연 정보 및 예매 상태 업데이트",
      },
    ],
    /* 개요에 들어가는 최종 시안 — PC·모바일을 나란히, 세로로 긴 페이지라 각각 상자 안에서 스크롤한다.
       mobile이 없으면 PC만 꽉 차게 나온다 */
    finalDesign: {
      pc: { src: sacDesignFinal, alt: "예술의전당 메인 페이지 최종 디자인 시안 (PC)" },
      mobile: { src: sacDesignFinalMobile, alt: "예술의전당 메인 페이지 최종 디자인 시안 (모바일)" },
      note: "* 제작 당시 시안 기준이며, 현재 사이트는 이후 운영 과정에서 일부 변경되었습니다.",
    },
  },
  {
    id: "ice",
    name: "인천시교육청 학교지원단",
    logo: iceLogo,
    summary: "리뉴얼",
    roles: ["publishing", "design"],
    contribution: { publishing: 100, design: 100 },
    year: "2023",
    period: "2023.09 - 2023.11",
    description: "인천광역시교육청 학교지원단 홈페이지 리뉴얼에서 메인 페이지 디자인과 퍼블리싱을 담당했습니다.",
    stack: ["HTML", "CSS"],
    features: [],
    capabilities: [
      {
        area: "디자인",
        badge: "design",
        title: "메인 페이지 리뉴얼 디자인",
        detail: "디자인 시안 제안, 기관 피드백 반영",
        imageGroups: [
          {
            label: "디자인 시안",
            images: [
              { src: iceDesignA, caption: "시안 A" },
              { src: iceDesignB, caption: "시안 B" },
              { src: iceDesignFinal, caption: "최종 시안" },
            ],
          },
        ],
      },
      {
        area: "퍼블리싱",
        badge: "publishing",
        title: "PC·모바일 대응 퍼블리싱",
        detail: "확정된 디자인을 HTML, CSS로 구현",
      },
    ],
    finalDesign: {
      pc: { src: iceDesignFinal, alt: "인천광역시교육청 학교지원단 메인 페이지 최종 디자인 (PC)" },
      mobile: { src: iceDesignFinalMobile, alt: "인천광역시교육청 학교지원단 메인 페이지 최종 디자인 (모바일)" },
    },
  },
  {
    /* 같은 시스템을 2021 구축 → 2023 유지보수·WA 갱신으로 두 번 맡음 — 프로젝트 하나로 묶는다 */
    id: "incheon-estimate",
    name: "인천시 추정분담금 시스템",
    logo: estimateLogo,
    summary: "구축/유지보수/웹접근성",
    /* 2021 구축 때 인증 획득 → 2023 유지보수 때 갱신 */
    certification: "WA 인증 · 갱신",
    roles: ["publishing", "design"],
    contribution: { publishing: 100, design: 50 },
    year: "2023",
    period: "2021 구축 · 2023 유지보수",
    description:
      "인천시 추정분담금 시스템을 2021년에 구축하며 웹접근성 품질인증(WA)을 받았고, 2023년 같은 시스템의 유지보수를 다시 맡아 인증을 갱신했습니다.",
    stack: ["HTML", "CSS", "jQuery"],
    features: [],
    capabilities: [
      {
        area: "구축",
        badge: "publishing",
        title: "시스템 화면 디자인·퍼블리싱 (2021)",
        detail: "추정분담금 시스템 화면 구축, WA 웹접근성 품질인증 획득",
      },
      {
        area: "웹접근성",
        badge: "default",
        title: "WA 웹접근성 품질인증 갱신 (2023)",
        detail: "2021년 받은 인증을 유지보수 단계에서 갱신 — 심사 기준에 맞춰 화면 점검·수정",
      },
      {
        area: "실무 경험",
        badge: "frontend",
        title: "보안 환경 현장 작업",
        detail: "보안 정책상 소스 반출이 제한돼 인천시청에서 직접 수정·반영",
      },
    ],
    /* 임시 이미지 — ice 프로젝트 것을 복사해 둔 것. 같은 파일 이름으로 덮어쓰면 된다 */
    finalDesign: {
      pc: { src: estimateDesignFinal, alt: "인천시 추정분담금 시스템 화면 (PC)" },
      mobile: { src: estimateDesignFinalMobile, alt: "인천시 추정분담금 시스템 화면 (모바일)" },
    },
  },
];

/* id로 하나 찾기 — ProjectDetail이 사용 */
export function getProject(id){
    return projects.find((project)=> project.id === id);
}
/* 최근 프로젝트 N개 — RecentlyProject가 사용 */
export function getRecentProjects (count = 4){
    return projects.slice( 0, count);
}
/* 최근 올린 것 N개 — LatestUpdates가 사용.
   Key Features 와 트러블슈팅에 붙인 date 를 모아 최신순으로 뽑는다.
   따로 적는 updates 목록을 두지 않는다 — 두 군데 적으면 한쪽만 고쳐진다 */
export function getLatestUpdates(count = 4) {
  return projects
    .flatMap((project) => [
      ...project.features
        .filter((feature) => feature.date)
        .map((feature) => ({
          id: `${project.id}-feature-${feature.title}`,
          type: "Feature",
          variant: "feature",   /* 뱃지 색 — 토큰 component.badge.feature */
          title: feature.title,
          date: feature.date,
          projectName: project.name,
          to: `/projects/${project.id}#key-features`,
          projectLogo: project.logo,
        })),
      ...getTroubleshootings(project.id)
        .filter((item) => item.date)
        .map((item) => ({
          id: `${project.id}-ts-${item.id}`,
          type: "Fix",
          variant: "fix",       /* 뱃지 색 — 토큰 component.badge.fix */
          title: item.title,
          date: item.date,
          projectName: project.name,
          to: `/projects/${project.id}/troubleshooting/${item.id}`,
          projectLogo: project.logo,
        })),
    ])
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, count);
}
/* 역할별 프로젝트 개수 — ProjectState가 사용 */
export function getRoleStats(){
  const counts={};

  projects.forEach((project)=>{
    project.roles.forEach((role)=>{
      counts[role] = (counts[role] ?? 0) +1
    });
  });
  return counts;
}
