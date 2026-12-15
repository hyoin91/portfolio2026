import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import Text from "../components/ui/Text";
import Icon from "../components/ui/Icon";
import { Column, RowCenter } from "../components/layout/Layout";
import { getRoleStats, getProject, ROLE_LABELS } from "../data/projects";
import { media } from "../styles/media";

/* About 전용 이미지는 images/about/ — 이름 앞부분이 쓰이는 섹션(hero·role·work·cta) */
/* 원본은 profile/profile-photo3.png(306px, 머리 위 여백 없는 누끼) — 크기는 그대로 두고 WebP로만 바꿔 씀 */
import profileSrc from "../assets/images/about/hero-photo.webp";
import waveHand from "../assets/images/about/hero-wave.svg";
import codeMark from "../assets/images/about/hero-code.svg";
import illustDesign from "../assets/images/about/role-design.png";
import illustPublishing from "../assets/images/about/role-publishing.png";
import illustFrontend from "../assets/images/about/role-frontend.png";
import ctaIcon from "../assets/images/about/cta-icon.png";
import workUnderstand from "../assets/images/about/work-understand.png";
import workBuild from "../assets/images/about/work-build.png";
import workCollab from "../assets/images/about/work-collab.png";
import workLearn from "../assets/images/about/work-learn.png";
import figma from "../assets/images/skills/figma.svg";
import photoshop from "../assets/images/skills/photoshop.svg";
import illustrator from "../assets/images/skills/illustrator.svg";
import html from "../assets/images/skills/html.svg";
import css from "../assets/images/skills/css.svg";
import react from "../assets/images/skills/react.svg";
import javascript from "../assets/images/skills/javascript.svg";
import typescript from "../assets/images/skills/typescript.svg";

/* ─────────────────────────────────────────────
   내용 — ✏️ 표시는 임시. 직접 고쳐 쓰면 된다
   ───────────────────────────────────────────── */

/* 역할 카드 3장 — 키는 roles 코드값. 프로젝트 개수는 projects.js에서 센다 */
const ROLES = [
  {
    role: "design",
    illust: illustDesign,
    desc: "와이어프레임부터 최종 시안까지, 화면 구조와 디자인 방향을 설계합니다",
    tools: [
      { src: figma, alt: "Figma" },
      { src: photoshop, alt: "Photoshop" },
      { src: illustrator, alt: "Illustrator" },
    ],
  },
  {
    role: "publishing",
    illust: illustPublishing,
    desc: "시맨틱 마크업과 반응형 CSS로 디자인을 구현하고 웹접근성 인증까지 책임집니다",
    tools: [
      { src: html, alt: "HTML" },
      { src: css, alt: "CSS" },
    ],
  },
  {
    role: "frontend",
    illust: illustFrontend,
    desc: "React · TypeScript 기반으로 서비스 기능을 구현하고, 디자인 토큰으로 일관된 UI 시스템을 구축합니다",
    tools: [
      
      { src: react, alt: "React" },
      { src: typescript, alt: "TypeScript" },
     { src: javascript, alt: "JavaScript" },   
    ],
  },
];

/* 걸어온 길 — 최근 순(왼쪽이 가장 최근). 빈 기간 없이 이어져 보이는 게 목적이라
   거래처·프로젝트는 각 카드 안의 태그로만 넣는다 (출판 일러스트는 이력서 «경력» 표 기준)
   current: true = 지금 하고 있는 일 → 노란 테두리 + 노란 그림자 */
const TIMELINE = [
  {
    period: "2026.08 ~ 현재",
    title: "팀 프로젝트",
    team: "React · TypeScript",
    role: "UI 디자인 및 프론트엔드 개발",
    /* 이름은 projects.js에서 — 프로젝트 이름을 바꾸면 여기도 따라간다 */
    links: ["ddoksobi", "zikguu"].map((id) => ({ to: `/projects/${id}`, label: getProject(id).name })),
    current: true,
  },
  {
    period: "2024.10 ~ 2025.02",
    duration: "5개월",
    title: "박물관문화재단",
    team: "프리랜서",
    role: "리뉴얼 및 웹접근성 · UI/UX 개발",
    links: [{ to: "/projects/museum", label: "박물관문화재단" }],
  },
  {
    period: "2021.04 ~ 2024.02",
    duration: "2년 10개월",
    title: "(주)버츄얼드림",
    team: "UI/UX팀",
    role: "웹퍼블리셔 및 디자이너",
    links: [{ to: "/projects", label: "공공기관 웹 프로젝트" }],
  },
  {
    period: "2016.03 ~ 2021.07",
    duration: "5년 5개월",
    title: "일러스트레이터",
    team: "프리랜서",
    role: "교재 · 동화 · 단행본 삽화",
    tags: ["사회평론 브릭스", "여의도순복음교회", "엄지교육", "마더텅", "코끼리아저씨", "삼성출판사", "사물의비밀"],
  },
];

/* 업무방식 — 카드 4장, 번호는 순서대로 자동으로 붙는다 */
const WORK_WAYS = [
  {
    illust: workUnderstand,
    title: "화면을 먼저 이해합니다",
    desc: "디자인 의도와 사용자 흐름을 파악하고 화면 구조를 고민합니다.",
  },
  {
    illust: workBuild,
    title: "디자인을 화면으로 구현합니다",
    desc: "디자인을 코드로 옮기고 다양한 환경에 맞게, 유지보수를 고려한 일관성 있는 뼈대를 완성합니다.",
  },
  {
    illust: workCollab,
    title: "함께 소통하며 완성합니다",
    desc: "기획자, 개발자, 고객사와 의견을 나누며 프로젝트를 진행합니다.",
  },
  {
    illust: workLearn,
    title: "새로운 것을 시도하고 익힙니다",
    desc: "새로운 기술과 도구를 익히고 직접 만들어보며 경험을 넓힙니다.",
  },
];

/* 링크 배지 색 — 트러블슈팅 영역 태그처럼 역할 배지 색 3가지를 순서대로 돌려 쓴다 */
const LINK_VARIANTS = ["frontend", "publishing", "design"];

function About() {
  const roleCounts = getRoleStats();
  /* 카드를 넘어서 이어 센다 — 옆 카드의 배지와 같은 색이 붙지 않게 */
  let linkIndex = 0;

  return (
    <Page $gap={20}>
      {/* ── 히어로: 인사(왼쪽) + 사진(오른쪽) ── */}
      <Hero>
        <Column $gap={6}>
          {/* styled(Text)에 as를 주면 Text가 통째로 h1로 바뀌어 size가 사라진다 → forwardedAs */}
          <Headline forwardedAs="h1" size="display">
            안녕하세요
            <Wave src={waveHand} alt="" />
            <br />
            디자인에서 코드까지
            <CodeMark src={codeMark} alt="" />
            <br />
            <Accent>화면 한 장</Accent>의 완성도를 고민합니다.
          </Headline>

          <Intro size="body" color="text-secondary">
            {/* ✏️ 자기소개 */}
            {/* 핵심 구절만 형광펜처럼 옅은 보라 배경 */}
            공공기관 웹사이트 디자인과 퍼블리싱을 시작으로, 다양한 웹 프로젝트를 경험하며{" "}
            <Highlight>화면을 설계하고 구현</Highlight>하는 역량을 쌓았습니다.
            <br />
            디자인부터 퍼블리싱, React 개발까지. 호기심은 넓게, 화면은 직접 뚝딱뚝딱 구현하며{" "}
            <Highlight>아이디어를 실제 서비스로</Highlight> 연결하는 과정을 즐깁니다.
          </Intro>
        </Column>

        {/* 사진 뒤 블러 2개 — 머리 왼쪽 보라(소개 글 형광펜과 같은 톤) + 몸 오른쪽 아래 파랑(제목 "화면 한 장" 파랑과 이어지는 톤, 카드 뒤까지 번짐) */}
        <HeroBlur aria-hidden="true" $color="blue" $top="-10%" $right="180px" $size="420px" />
        <HeroBlur aria-hidden="true" $color="blue" $top="35%" $right="-120px" $size="460px" $opacity={0.6} />
        <Photo src={profileSrc} alt="이효인 프로필 사진" />
      </Hero>

      {/* ── 역할 카드 3장 ── */}
      <RoleGrid>
        {ROLES.map(({ role, illust, desc, tools }, index) => (
          <RoleCard key={role} $role={role}>
            <Column $gap={2} style={{ alignItems: "center" }}>
              {/* <StepPill size="body" >{String(index + 1).padStart(2, "0")}</StepPill> */}
              <Illust src={illust} alt="" />
            </Column>

            <Column $gap={3} style={{ alignItems: "center" }}>
              {/* 제목 + 프로젝트 개수 */}
              <TitleRow $gap={2}>
                <Text as="h2" size="title" weight="semibold">{ROLE_LABELS[role]}</Text>
                <CountPill>
                  📁
                  {roleCounts[role] ?? 0}
                </CountPill>
              </TitleRow>
              <RoleDesc size="text">{desc}</RoleDesc>

            </Column>
                          <Tools>
                {tools.map((tool) => (
                  <Icon key={tool.alt} src={tool.src} alt={tool.alt} size="lg" />
                ))}
              </Tools>
          </RoleCard>
        ))}
      </RoleGrid>

      {/* ── 걸어온 길 — 카드, 왼쪽이 가장 최근 ── */}
      <Column $gap={6}>
        <Text as="h2" size="heading">걸어온 길</Text>
        <CareerGrid>
          {TIMELINE.map((stage) => (
            <CareerCard key={stage.title} $current={stage.current}>
              {/* 1묶음: 기간 + 이름 */}
              <Column $gap={1}>
                <Text size="text" color="text-secondary">
                  {stage.period}
                  {/* 끝난 단계만 기간 길이를 붙인다 */}
                  {stage.duration && ` · ${stage.duration}`}
                </Text>
                <Text as="h3" size="title" weight="semibold">{stage.title}</Text>
              </Column>

              {/* 2묶음: 소속 + 직무 */}
              <Column $gap={1}>
                <Text size="body">{stage.team}</Text>
                <Text size="body" color="text-secondary">{stage.role}</Text>
              </Column>

              {/* 3묶음: 거래처 태그 또는 프로젝트 링크 */}
              {stage.tags && (
                <Tags>
                  {stage.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
                </Tags>
              )}
              {stage.links && (
                <Tags>
                  {stage.links.map((link) => (
                    <TagLink
                      key={link.to}
                      to={link.to}
                      $variant={LINK_VARIANTS[linkIndex++ % LINK_VARIANTS.length]}
                    >
                      {link.label}
                      <Icon component={ArrowUpRight} size="xs" />
                    </TagLink>
                  ))}
                </Tags>
              )}
            </CareerCard>
          ))}
        </CareerGrid>
      </Column>

      {/* ── 업무방식 — 뒤에 흐릿한 색 덩어리(Blur)를 깔고 흰 카드 2×2 ── */}
      <WorkWay>
        {/* 장식용 배경 — 스크린리더가 읽지 않게 aria-hidden */}
        <Blur aria-hidden="true" $color="sky" $top="-10%" $left="25%" $size="420px" />
        <Blur aria-hidden="true" $color="purple" $top="55%" $left="-15%" $size="300px" $opacity={0.4} />
        <Blur aria-hidden="true" $color="blue" $top="35%" $right="-17%" $size="400px" />

        <Text as="h2" size="heading">업무방식</Text>
        <WorkGrid>
          {WORK_WAYS.map((way, index) => (
            <WorkCard key={way.title}>
              <WorkIllust src={way.illust} alt="" />
              <Column $gap={1}>
                <Text as="h3" size="body" weight="semibold">
                  {String(index + 1).padStart(2, "0")}. {way.title}
                </Text>
                <Text size="text" color="text-secondary">{way.desc}</Text>
              </Column>
            </WorkCard>
          ))}
        </WorkGrid>
      </WorkWay>

      {/* ── 마무리: 연락 유도 ── */}
      <Cta>
        <CtaText>
          <CtaIcon src={ctaIcon} alt="" />
          <Column $gap={1}>
            <Text as="h2" size="title" weight="semibold">디자인과 개발을 잇는 사람</Text>
            <Text size="body" color="text-secondary">
              더 나은 경험을 만드는 프론트엔드 퍼블리셔로 성장하고 싶습니다
            </Text>
          </Column>
        </CtaText>
        <CtaButton to="/contact">Contact</CtaButton>
      </Cta>
    </Page>
  );
}

export default About;

//---------------------styled----------------//

const Page = styled(Column)`
  justify-content: flex-start;
  padding: var(--spacing-8) 0 var(--spacing-20);

  ${media.maxSm} {
    gap: var(--spacing-12);
    padding-top: var(--spacing-4);
  }
`;

/* ── 히어로 ── */

/* 글(넓게) + 사진(고정폭). 좁은 화면에선 사진이 위로 */
/* margin-right — Hero의 오른쪽 끝을 콘텐츠 여백 너머 브라우저 끝까지 늘린다.
   100%(콘텐츠 폭) − 100vw(브라우저 폭) = 양쪽 여백 합의 음수 → 반으로 나누면 오른쪽 여백만큼.
   그래서 사진(오른쪽 칸)이 브라우저 끝에 붙는다 */
/* position + isolation — 블러(z-index: -1)가 페이지 배경 뒤로 숨지 않고 Hero 안 맨 아래 층에 깔리게.
   Hero 전체는 RoleGrid(z-index: 1)보다 아래라, 블러도 사진도 카드를 가리지 않는다 */
const Hero = styled.section`
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: var(--spacing-12);
  margin-right: calc((100% - 100vw) / 2);
  //padding: 0 var(--spacing-10);

  ${media.maxMd} {
    padding: 0;
  }
  /* 한 줄로 쌓이는 화면에선 글도 같이 늘어나 버리므로 원래대로 */
  ${media.maxSm} {
    grid-template-columns: 1fr;
    gap: var(--spacing-8);
    margin-right: 0;
  }
`;

/* 큰 제목 — 줄간격을 살짝 넓혀 세 줄이 답답하지 않게 */
const Headline = styled(Text)`
`;

/* 손 흔들기 — 손목(오른쪽 아래)을 축으로 좌우로 흔들고, 잠깐 쉬었다가 반복 */
const waving = keyframes`
  0%, 60%, 100% { transform: rotate(0deg); }
  10%, 30% { transform: rotate(14deg); }
  20% { transform: rotate(-8deg); }
  40% { transform: rotate(-4deg); }
  50% { transform: rotate(10deg); }
`;

/* "안녕하세요" 바로 뒤에 붙는 손 */
const Wave = styled.img`
  display: inline-block;
  height: 1em;
  width: auto;
  vertical-align: -0.12em;
  margin-left: 0.15em;
  transform-origin: 70% 70%;
  animation: ${waving} 2.4s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

/* 원본 55×32(가로로 긴 모양) — 높이만 정하고 폭은 비율대로 */
const CodeMark = styled.img`
  display: inline-block;
  width: 1.4em;
  margin-left: 0.15em;
`;

const Accent = styled.span`
  color: var(--color-brand-primary);
`;

/* 줄간격을 넉넉히 — 형광펜 배경끼리 위아래로 붙지 않게 */
const Intro = styled(Text)`
  max-width:600px;
  line-height: var(--line-heights-relaxed);
`;

/* 형광펜 — 줄이 바뀌어도 줄마다 배경·둥근 모서리가 따로 붙는다(box-decoration-break) */
const Highlight = styled.mark`
  display: inline;
 // padding: 2px var(--spacing-1);
  /* 좌우 padding만큼 margin을 빼서 글자 간격은 그대로 ("구현"+"하는"이 띄어 보이지 않게) */
  //margin: 0 calc(var(--spacing-1) * -1);
  background: var(--color-surface-highlight);
  color: inherit;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
`;

/* 흑백 사진이 아래 역할 카드 뒤로 살짝 숨는 구도.
   absolute로 띄우지 않고 음수 margin-bottom으로 "내 자리를 실제보다 짧게 신고"한다 —
   사진은 원래 크기로 그려지지만 Hero 높이 계산에선 아래쪽이 빠지므로, 다음 섹션(RoleGrid)이
   사진 아래쪽 위로 올라와 겹친다. 사진이 문서 흐름 안에 남아 있어서 글이 길어져도 Hero가 같이 늘어난다.
   -2배 = 섹션 사이 간격(spacing-20)만큼 내려오고, 그만큼 더 카드 뒤로 들어간다 */
const Photo = styled.img`
  width: 380px;
  /* 오른쪽 팔 살짝 자르기 — 브라우저 끝(Hero 오른쪽 끝)보다 40px 더 밀어낸다.
     밀려난 부분은 GlobalStyle의 #root { overflow-x: clip }이 브라우저 끝에서 잘라낸다.
     숫자가 클수록 더 많이 잘린다 */
  margin-right: -16px;
  /* reset.css의 img { max-width: 100% } 해제 — 안 풀면 음수 마진만큼 칸이 좁아지고,
     사진이 "칸 폭 100%"에 걸려 밀려나는 대신 그만큼 줄어든다 */
  max-width: none;
  margin-bottom: calc(var(--spacing-20) * -2);
  //filter: grayscale(1);

  /* 카드가 한 줄로 쌓이는 화면에선 겹치지 않게 원래대로 */
  ${media.maxMd} {
    margin-bottom: 0;
  }
  ${media.maxSm} {
    order: -1;
    width: 200px;
    margin-right: 0;
  }
`;

/* ── 역할 카드 ── */

/* position: relative — 위에서 내려온 사진보다 카드가 위에 그려지게 (위치 지정 요소가 일반 요소보다 위 층) */
const RoleGrid = styled.section`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-8);
  //padding: 0 var(--spacing-10);

  ${media.maxLg} {
    gap: var(--spacing-6);
    padding: 0;
  }
  ${media.maxMd} {
    grid-template-columns: 1fr;
    max-width: 480px;
    width: 100%;
    margin: 0 auto;
  }
`;

/* 카드마다 배경색이 다르다(시안) — $role이 토큰 이름 끝에 그대로 붙는다
   design → --color-surface-role-card-design */
const RoleCard = styled.article`
  display: flex;
  flex-direction: column;
  align-items: center;
  
  gap: var(--spacing-4);
  justify-content: space-between;
  padding: var(--spacing-6) var(--spacing-6) var(--spacing-8);
  border-radius: var(--border-radius-xl);
  background: var(--color-surface-role-card-${({ $role }) => $role});
  text-align: center;
  transition: transform var(--motion-normal);

  &:hover {
    transform: translateY(-4px);
  }
  @media (prefers-reduced-motion: reduce) {
    &:hover {
      transform: none;
    }
  }
`;

// const StepPill = styled(Text)`
//   padding: 3px var(--spacing-2);
//   border-radius: var(--border-radius-pill);
//   background: var(--color-surface-primary);
//   color: var(--color-text-tertiary);
//   font-weight: var(--font-weights-semibold);
// `;

/* 원본 94×63 — 더 키우면 흐려지므로 원본 크기 그대로 */
const Illust = styled.img`
  width: 70px;
  height:auto;
  margin-top:var(--spacing-4);
`;

/* 줄 길이를 고르게 나눠 한 단어만 덩그러니 남지 않게 */
const RoleDesc = styled(Text)`
  text-wrap: balance;
`;

const Tools = styled.div`
  display: flex;
  justify-content: center;
  gap: var(--spacing-1);
`;

/* 제목 + 개수 — 박스 가운데가 아니라 글자 밑선(baseline)에 맞춘다 */
const TitleRow = styled(RowCenter)`
  align-items: center;
`;

const CountPill = styled.span`
  display: inline-flex;
  align-items: center;
 color:#ffbf5d;
  
  font-weight: var(--font-weights-medium);
`;

/* ── 걸어온 길 ── */

/* 항상 꽉 채운다 — 4장 한 줄 → 2장씩 → 1장씩 (auto-fill이면 넓은 화면에서 오른쪽이 빈다) */
const CareerGrid = styled.ol`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-4);

  /* 1260px 아래로는 4칸이 좁아 기간 줄이 꺾인다 → 2칸 */
  ${media.maxLg} {
    grid-template-columns: repeat(2, 1fr);
  }
  ${media.maxXs} {
    grid-template-columns: 1fr;
  }
`;

const CareerCard = styled.li`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-5);
  padding: var(--spacing-6);
  border-radius: var(--border-radius-sm);
  border: 1px solid var(--color-border-default);
  background: var(--color-surface-primary);

  /* 태그는 카드 바닥으로 — 위 내용 길이가 달라도 태그 줄이 맞는다 */
  & > :last-child {
    margin-top: auto;
  }

  /* 지금 하는 일 — 노란 테두리 + 노란 그림자 */
  ${({ $current }) =>
    $current &&
    `
    border-color: var(--color-border-recent);
    box-shadow: 0 0 38px color-mix(in srgb, var(--color-border-recent) 34%, transparent);
  `}
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-1);
`;

const Tag = styled.span`
  padding: 2px var(--spacing-2);
  border-radius: var(--border-radius-xs);
  background: var(--color-surface-secondary);
  color: var(--color-text-secondary);
  font-size: var(--font-sizes-12);
`;

/* 누르면 이동하는 태그 — 색은 Badge와 같은 토큰($variant), 화살표로 링크임을 알린다 */
const TagLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: var(--component-badge-padding-y) var(--component-badge-padding-x);
  border-radius: var(--component-badge-radius);
  background: var(--component-badge-${({ $variant }) => $variant}-background);
  color: var(--component-badge-${({ $variant }) => $variant}-text);
  font-size: var(--font-sizes-14);
  font-weight: var(--font-weights-medium);
  transition: filter var(--motion-fast);

  /* 화살표도 글자색을 따라가게 (Icon의 기본 색 덮어쓰기) */
  & > span {
    color: inherit;
  }
  /* 배지마다 색이 달라서 배경을 바꾸는 대신 살짝 어둡게 */
  &:hover {
    filter: brightness(0.95);
  }
  &:focus-visible {
    outline: 2px solid var(--color-border-focus);
    outline-offset: 2px;
  }
`;

/* ── 업무방식 ── */

/* isolation: 이 안에서 새 쌓임 맥락을 만든다 → Blur의 z-index:-1이 페이지 배경 뒤로 사라지지 않고
   이 섹션 배경 바로 위·카드 아래에 깔린다 */
const WorkWay = styled.section`
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
  padding: var(--spacing-8) 0;
`;

/* 흐릿한 색 덩어리 — 원을 그리고 filter: blur로 번지게. $top/$left/$right는 섹션 기준 위치.
   오른쪽에 붙일 땐 $right를 쓴다 — left로 밀면 상자가 화면 밖으로 나가 가로 스크롤이 생긴다
   (번지는 blur 자체는 스크롤을 만들지 않고, 상자 크기만 따진다) */
const Blur = styled.span`
  position: absolute;
  top: ${({ $top }) => $top};
  ${({ $left }) => $left != null && `left: ${$left};`}
  ${({ $right }) => $right != null && `right: ${$right};`}
  z-index: -1;
  width: ${({ $size }) => $size};
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--color-surface-blur-${({ $color }) => $color});
  /* 덩어리마다 진하기를 따로 줄 수 있게 — 안 주면 0.7 */
  opacity: ${({ $opacity }) => $opacity ?? 0.7};
  filter: blur(80px);
  pointer-events: none;

  /* 좁은 화면에선 덩어리를 줄여 화면 밖으로 크게 넘치지 않게 */
  ${media.maxSm} {
    width: calc(${({ $size }) => $size} * 0.6);
  }
`;

/* 히어로 블러 — 업무방식 Blur와 같은 부품. 한 줄로 쌓이는 화면에선 사진이 왼쪽으로 가서 위치가 안 맞으므로 숨김 */
const HeroBlur = styled(Blur)`
  ${media.maxSm} {
    display: none;
  }
`;

const WorkGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-4);

  ${media.maxSm} {
    grid-template-columns: 1fr;
  }
`;

/* 그림(왼쪽) + 글. 흰 배경을 살짝 투명하게 해서 뒤 블러 색이 은은하게 비친다 */
const WorkCard = styled.li`
  display: flex;
  align-items: center;
  gap: var(--spacing-5);
  padding: var(--spacing-5) var(--spacing-6);
  border-radius: var(--border-radius-md);
  background: color-mix(in srgb, var(--color-surface-primary) 85%, transparent);
  box-shadow: var(--component-card-default-shadow);

  ${media.maxXs} {
    align-items: flex-start;
    padding: var(--spacing-4);
  }
`;

/* 그림 — 원본 크기가 제각각이라 폭만 맞춘다 */
const WorkIllust = styled.img`
  flex: 0 0 auto;
  width: 64px;
  height: auto;
`;

/* ── 마무리 패널 ── */

/* position: relative — 바로 위 업무방식 섹션(relative)의 블러가 이 패널을 덮지 않게 같은 층으로 올린다 */
const Cta = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-6);
  padding: var(--spacing-10);
  border-radius: var(--border-radius-2xl);
  border: 1.5px solid var(--color-border-highlight);
  background: var(--color-surface-primary);
  box-shadow: var(--component-card-default-shadow);

  ${media.maxSm} {
    flex-direction: column;
    align-items: flex-start;
    padding: var(--spacing-8) var(--spacing-6);
    border-radius: var(--border-radius-xl);
  }
`;

const CtaText = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-6);

  ${media.maxXs} {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-4);
  }
`;

const CtaIcon = styled.img`
  flex: 0 0 auto;
  width: 51px;
  height: 47px;
`;

const CtaButton = styled(Link)`
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 54px;
  padding: 0 var(--spacing-12);
  border-radius: var(--border-radius-pill);
  background: var(--component-button-primary-background);
  color: var(--component-button-primary-text);
  font-size: var(--font-sizes-20);
  font-weight: var(--font-weights-semibold);
  transition: background var(--motion-fast);

  &:hover {
    background: var(--component-button-primary-background-hover);
  }
  &:focus-visible {
    outline: 2px solid var(--color-border-focus);
    outline-offset: 3px;
  }

  ${media.maxSm} {
    align-self: stretch;
  }
`;
