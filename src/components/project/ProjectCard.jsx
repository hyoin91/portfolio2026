import styled from "styled-components";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import Text from "../ui/Text";
import Badge from "../ui/Badge";
import CertBadge from "../ui/CertBadge";
import {Lightbulb} from "lucide-react";
import Icon from "../ui/Icon";
import { Column, Row, RowBetween, Wrap } from "../layout/Layout";
import { ROLE_LABELS ,  getCertLabel} from "../../data/projects";

/* 카드 위 썸네일로 쓸 이미지 — 프로젝트마다 가진 이미지가 달라서 있는 것부터 차례로 고른다.
   thumbnail(직접 지정) → 개요 이미지 첫 장 → 개요 intro 첫 장. 셋 다 없으면 회색 자리만.
   thumbnail은 배열도 된다(앱처럼 세로 화면 여러 장을 나란히) — 그래서 항상 배열로 돌려준다 */
function getThumbnails(project) {
  const picked =
    project.thumbnail ??
    project.finalDesign?.images?.[0]?.src ??
    project.introImages?.[0];
  if (!picked) return [];
  return Array.isArray(picked) ? picked : [picked];
}

/* Projects 목록의 카드 한 장 — 카드 전체가 상세 페이지(/projects/:id) 링크 */
function ProjectCard({ project }) {
  const thumbnails = getThumbnails(project);
  const certLabel = getCertLabel(project);

  return (
    <Card to={`/projects/${project.id}`}>
      <Thumb>
        {thumbnails.map((src) => (
          <ThumbImg key={src} src={src} alt="" loading="lazy" />
        ))}
      </Thumb>

      <Body $gap={3}>
        {/* 로고 + 이름 + 한 줄 요약 */}
        <Column $gap={1}>
          <Row $gap={2} style={{ alignItems: "center" }}>
            {project.logo && <Logo src={project.logo} alt="" />}
            <Text as="h2" size="title" weight="semibold">{project.name}</Text>
          </Row>
          <Text size="text" color="text-secondary">{project.summary}</Text>
        </Column>

        {/* 역할 배지 — 상세 페이지 상단과 같은 모양(코드값은 variant, 글자는 ROLE_LABELS + 기여도) */}
        <Wrap $gap={2}>
          {project.roles.map((role) => {
            const label = ROLE_LABELS[role] ?? role;
            const percent = project.contribution?.[role];
            return (
              <Badge key={role} variant={role}>
                {percent != null ? `${label} ${percent}%` : label}
              </Badge>
            );
          })}
          {/* 인증 받은 프로젝트만 — 역할 배지 뒤에 테두리형 태그 */}
          {certLabel && <CertBadge>{certLabel}</CertBadge>}
          {/*제안용 시안*/}
          {project.proposal && <CertBadge icon={Lightbulb}>제안용 시안</CertBadge>}
        </Wrap>

        <Desc size="text">{project.description}</Desc>

        {/* 맨 아래: 기간 + 화살표. margin-top: auto로 카드 높이가 달라도 바닥에 붙는다 */}
        <Footer>
          <Text size="caption" color="text-tertiary">{project.period}</Text>
          <Arrow component={ArrowUpRight} size="sm" color="text-secondary" />
        </Footer>
      </Body>
    </Card>
  );
}

export default ProjectCard;

//---------------------styled----------------//

/* 대시보드·상세 페이지의 카드(Section default)와 같은 토큰을 쓴다 */
const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  background: var(--component-card-default-background);
  border-radius: var(--component-card-default-radius);
  box-shadow: var(--component-card-default-shadow);
  /* 평소에도 투명 테두리로 자리를 잡아 둔다 — hover 때 1px 밀리지 않게 */
  border: 1px solid transparent;
  overflow: hidden;
  transition: border-color var(--motion-fast), transform var(--motion-fast);

  &:hover,
  &:focus-visible {
    border-color: var(--color-border-focus);
    outline: none;
  }
`;

/* 썸네일 자리 — 가로로 넓게, 페이지 윗부분(첫 화면)만 */
const Thumb = styled.div`
  display: flex;   /* 여러 장이면 같은 폭으로 나란히 */
  aspect-ratio: 16 / 9;
   gap: var(--spacing-2);
  background: var(--color-surface-primary);   /* 흰색 — 썸네일 두 장 사이 틈이 카드 배경처럼 보이게 */
  border-bottom: 1px solid var(--color-border-default);
  overflow: hidden;
`;

const ThumbImg = styled.img`
  display: block;
  flex: 1;
  min-width: 0;   /* 이미지 원래 폭 때문에 칸이 늘어나지 않게 */
  height: 100%;
  object-fit: cover;
  object-position: top;
  transition: transform var(--motion-fast);

  ${Card}:hover & {
    transform: scale(1.02);
  }
`;

const Body = styled(Column)`
  flex: 1;
  justify-content: flex-start;
  padding: var(--component-card-default-padding);
`;

const Logo = styled.img`
  flex: 0 0 auto;
  width: var(--sizing-icon-md);
  height: var(--sizing-icon-md);
  border-radius: var(--border-radius-xs);
  object-fit: contain;
`;

/* 설명은 최대 2줄 — 넘치면 … (카드 높이가 프로젝트마다 크게 달라지지 않게) */
const Desc = styled(Text)`
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Footer = styled(RowBetween)`
  margin-top: auto;
  padding-top: var(--spacing-2);
`;

const Arrow = styled(Icon)`
  transition: transform var(--motion-fast);

  ${Card}:hover & {
    transform: translate(2px, -2px);
  }
`;
