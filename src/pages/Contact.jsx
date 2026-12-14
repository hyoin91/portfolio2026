import { useState } from "react";
import styled from "styled-components";
import { Mail, GitBranch, FileText, Copy, Check, ArrowUpRight, Briefcase, MapPin, Clock, Sparkles } from "lucide-react";

import Text from "../components/ui/Text";
import Icon from "../components/ui/Icon";
import Section from "../components/common/Section";
import { Column } from "../components/layout/Layout";
import { media } from "../styles/media";

/* ─────────────────────────────────────────────
   내용 — ✏️ 표시는 임시 값. 직접 고쳐 쓰면 된다
   ───────────────────────────────────────────── */

const EMAIL = "your.email@example.com"; // ✏️ 실제 메일 주소

/* 연락 수단 — href가 없으면(준비 중) 화살표 대신 «준비 중» 글자 */
const CHANNELS = [
  {
    icon: GitBranch,
    label: "GitHub",
    value: "github.com/hyoin91",
    href: "https://github.com/hyoin91",
  },
  {
    icon: FileText,
    label: "Resume",
    value: "이력서 PDF",
    href: null, // ✏️ PDF를 public/ 에 넣고 "/resume.pdf" 처럼 적으면 링크가 켜진다
  },
];

/* 오른쪽 어두운 패널 — 지금 찾는 일 */
const AVAILABILITY = [
  { icon: Briefcase, label: "희망 포지션", value: "UI 엔지니어 · 프론트엔드 개발" }, // ✏️
  { icon: MapPin, label: "근무 지역", value: "서울 · 인천 / 원격 가능" }, // ✏️
  { icon: Clock, label: "답장", value: "평일 기준 하루 안에" }, // ✏️
];

function Contact() {
  /* 메일 주소 복사 후 2초 동안 «복사됨» 표시 */
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* 클립보드 권한이 없는 환경 — 조용히 넘어가고 mailto 링크를 쓰면 된다 */
    }
  }

  return (
    <Page $gap={10}>
      {/* ── 머리말 ── */}
      <Column $gap={3}>
        <Text size="body" weight="semibold" color="text-brand">Contact</Text>
        <Text as="h1" size="display">
          함께 일할 이야기를
          <br />
          기다리고 있어요
        </Text>
        <Lead size="body" color="text-secondary">
          {/* ✏️ */}
          채용, 프로젝트 협업, 포트폴리오에 대한 질문 모두 좋아요. 메일이 가장 빠릅니다.
        </Lead>
      </Column>

      <Grid>
        {/* ── 왼쪽: 메일(크게) + 나머지 연락 수단 ── */}
        <Section title="Get in touch">
          <EmailBox>
            <Column $gap={1}>
              <Text size="note" color="text-tertiary">Email</Text>
              <EmailLink href={`mailto:${EMAIL}`}>{EMAIL}</EmailLink>
            </Column>
            <ButtonRow>
              <GhostButton type="button" onClick={handleCopy} aria-live="polite">
                <Icon component={copied ? Check : Copy} size="sm" color={copied ? "brand-primary" : "text-primary"} />
                {copied ? "복사됨" : "주소 복사"}
              </GhostButton>
              <PrimaryButton href={`mailto:${EMAIL}`}>
                <Icon component={Mail} size="sm" color="text-inverse" />
                메일 쓰기
              </PrimaryButton>
            </ButtonRow>
          </EmailBox>

          <Channels>
            {CHANNELS.map(({ icon, label, value, href }) => {
              const content = (
                <>
                  <ChannelIcon>
                    <Icon component={icon} size="md" color="brand-primary" strokeWidth={1.5} />
                  </ChannelIcon>
                  <Column $gap={1} style={{ flex: 1, minWidth: 0 }}>
                    <Text size="note" color="text-tertiary">{label}</Text>
                    <Text size="body">{value}</Text>
                  </Column>
                  {href ? (
                    <Icon component={ArrowUpRight} size="md" color="text-secondary" />
                  ) : (
                    <Text size="note" color="text-tertiary">준비 중</Text>
                  )}
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <ChannelLink href={href} target="_blank" rel="noreferrer">{content}</ChannelLink>
                  ) : (
                    <ChannelStatic>{content}</ChannelStatic>
                  )}
                </li>
              );
            })}
          </Channels>
        </Section>

        {/* ── 오른쪽: 지금 찾는 일 (어두운 패널) ── */}
        <Panel>
          <Column $gap={4}>
            <Status>
              <StatusDot />
              <Text size="note" weight="medium" color="text-on-feature">새로운 기회를 찾고 있어요</Text>
            </Status>
            <Text as="h2" size="heading" color="text-on-feature">
              지금 이런 일을
              <br />
              찾고 있어요
            </Text>
          </Column>

          <PanelList>
            {AVAILABILITY.map(({ icon, label, value }) => (
              <PanelItem key={label}>
                <Icon component={icon} size="sm" color="text-on-feature-muted" strokeWidth={1.5} />
                <Column $gap={1}>
                  <Text size="note" color="text-on-feature-muted">{label}</Text>
                  <Text size="body" color="text-on-feature">{value}</Text>
                </Column>
              </PanelItem>
            ))}
          </PanelList>

          <PanelNote>
            <Icon component={Sparkles} size="sm" color="text-on-feature-muted" strokeWidth={1.5} />
            <Text size="note" color="text-on-feature-muted">
              {/* ✏️ */}
              디자인과 개발 사이를 잇는 일이라면 어떤 형태든 이야기 나눠요.
            </Text>
          </PanelNote>
        </Panel>
      </Grid>
    </Page>
  );
}

export default Contact;

//---------------------styled----------------//

const Page = styled(Column)`
  justify-content: flex-start;
  padding: var(--spacing-8) 0 var(--spacing-16);

  ${media.maxSm} {
    gap: var(--spacing-8);
    padding-top: var(--spacing-4);
  }
`;

const Lead = styled(Text)`
  max-width: 640px;
`;

/* 연락 카드(넓게) + 어두운 패널(좁게). 두 칸 높이를 맞춘다 */
const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: var(--spacing-4);

  ${media.maxMd} {
    grid-template-columns: 1fr;
  }
`;

/* 메일 상자 — 주소를 크게, 버튼 두 개는 오른쪽(좁으면 아래로) */
const EmailBox = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-5);
  padding: var(--spacing-6);
  border-radius: var(--border-radius-lg);
  background: var(--color-brand-subtle);
`;

const EmailLink = styled.a`
  font-size: var(--font-sizes-24);
  font-weight: var(--font-weights-semibold);
  color: var(--color-text-primary);
  overflow-wrap: anywhere;

  &:hover {
    color: var(--color-brand-primary);
  }

  ${media.maxXs} {
    font-size: var(--font-sizes-20);
  }
`;

const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
`;

const buttonBase = `
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  height: var(--component-button-primary-height);
  padding: 0 var(--spacing-5);
  border-radius: var(--border-radius-pill);
  font-size: var(--font-sizes-14);
  font-weight: var(--font-weights-semibold);
  white-space: nowrap;
  transition: background var(--motion-fast), border-color var(--motion-fast);

  &:focus-visible {
    outline: 2px solid var(--color-border-focus);
    outline-offset: 2px;
  }
`;

const GhostButton = styled.button`
  ${buttonBase}
  background: var(--color-surface-primary);
  border: 1px solid var(--color-border-default);
  color: var(--color-text-primary);

  &:hover {
    border-color: var(--color-border-focus);
  }
`;

const PrimaryButton = styled.a`
  ${buttonBase}
  background: var(--component-button-primary-background);
  color: var(--component-button-primary-text);

  &:hover {
    background: var(--component-button-primary-background-hover);
  }
`;

/* 나머지 연락 수단 — 한 줄씩, 사이는 가는 선 */
const Channels = styled.ul`
  display: flex;
  flex-direction: column;

  > li + li {
    border-top: 1px solid var(--color-border-default);
  }
`;

const channelRow = `
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-4) var(--spacing-2);
`;

const ChannelLink = styled.a`
  ${channelRow}
  border-radius: var(--border-radius-md);
  transition: background var(--motion-fast);

  &:hover,
  &:focus-visible {
    background: var(--color-surface-secondary);
    outline: none;
  }
`;

const ChannelStatic = styled.div`
  ${channelRow}
`;

const ChannelIcon = styled.span`
  flex: 0 0 auto;
  display: inline-flex;
  padding: var(--spacing-3);
  border-radius: 50%;
  background: var(--color-brand-subtle);
`;

/* 어두운 패널 — About의 마무리 패널과 같은 feature 토큰. 오른쪽 위에 옅은 원 */
const Panel = styled.section`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
  padding: var(--spacing-10) var(--spacing-8);
  border-radius: var(--component-card-default-radius);
  background: var(--component-feature-card-panel-background);

  &::before {
    content: "";
    position: absolute;
    z-index: -1;
    width: 320px;
    height: 320px;
    top: -140px;
    right: -120px;
    border-radius: 50%;
    background: radial-gradient(circle, var(--color-surface-feature-glow) 0%, transparent 70%);
    opacity: 0.35;
  }

  ${media.maxXs} {
    padding: var(--spacing-8) var(--spacing-6);
  }
`;

const Status = styled.div`
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-1) var(--spacing-3);
  border: 1px solid var(--component-feature-card-border);
  border-radius: var(--border-radius-pill);
`;

/* 초록 점 — «지금 연락 가능» 신호. 은은하게 깜빡이고, 동작 줄이기 설정이면 멈춘다 */
const StatusDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-success-primary);
  /* 어두운 패널 위에서 점이 묻히지 않게 같은 색의 옅은 테두리 */
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-success-primary) 35%, transparent);
  animation: pulse 2s ease-in-out infinite;

  @keyframes pulse {
    50% { opacity: 0.35; }
  }
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const PanelList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-5);
`;

const PanelItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-3);

  /* 아이콘을 첫 줄(라벨) 높이에 맞춘다 */
  > :first-child {
    margin-top: 2px;
  }
`;

const PanelNote = styled.div`
  display: flex;
  gap: var(--spacing-2);
  margin-top: auto;
  padding-top: var(--spacing-5);
  border-top: 1px solid var(--component-feature-card-border);
`;
