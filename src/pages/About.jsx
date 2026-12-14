import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import Text from "../components/ui/Text";
import Icon from "../components/ui/Icon";
import { Column, RowCenter } from "../components/layout/Layout";
import { getRoleStats, getProject, ROLE_LABELS } from "../data/projects";
import { media } from "../styles/media";

import profileSrc from "../assets/images/Frame 2841.png";
import waveHand from "../assets/images/noto_waving-hand.svg";
import codeMark from "../assets/images/streamline-stickies-color_programming.svg";
import illustDesign from "../assets/images/Group 569.png";
import illustPublishing from "../assets/images/image 117.png";
import illustFrontend from "../assets/images/image 113.png";
import ctaIcon from "../assets/images/Group 577.png";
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
const Hero = styled.section`
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: var(--spacing-12);
  //padding: 0 var(--spacing-10);

  ${media.maxMd} {
    padding: 0;
  }
  ${media.maxSm} {
    grid-template-columns: 1fr;
    gap: var(--spacing-8);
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
  padding: 2px var(--spacing-1);
  /* 좌우 padding만큼 margin을 빼서 글자 간격은 그대로 ("구현"+"하는"이 띄어 보이지 않게) */
  margin: 0 calc(var(--spacing-1) * -1);
  border-radius: var(--border-radius-xs);
  background: var(--color-surface-highlight);
  color: inherit;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
`;

const Photo = styled.img`
  width: 260px;
  aspect-ratio: 260 / 295;
  object-fit: cover;
  border-radius: var(--border-radius-2xl);
  box-shadow: var(--component-card-default-shadow);

  ${media.maxSm} {
    order: -1;
    width: 200px;
  }
`;

/* ── 역할 카드 ── */

const RoleGrid = styled.section`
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

/* ── 마무리 패널 ── */

const Cta = styled.section`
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
