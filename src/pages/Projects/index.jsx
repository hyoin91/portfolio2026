import { useState } from "react";
import styled from "styled-components";

import Text from "../../components/ui/Text";
import ProjectCard from "../../components/project/ProjectCard";
import { Column, Row } from "../../components/layout/Layout";
import { projects, ROLE_LABELS } from "../../data/projects";
import { media } from "../../styles/media";

/* 필터 버튼 목록 — "all" + 역할 코드. 글자는 ROLE_LABELS를 그대로 쓴다 */
const FILTERS = ["all", "frontend", "publishing", "design"];

function Projects() {
  /* 지금 눌린 필터. 처음엔 전체 */
  const [filter, setFilter] = useState("all");

  /* 필터에 맞는 프로젝트만 — roles 배열에 그 역할이 들어 있으면 통과 */
  const visible =
    filter === "all" ? projects : projects.filter((project) => project.roles.includes(filter));

  return (
    <Page $gap={6}>
      {/* 제목 + 개수 */}
      <Column $gap={4}>
        <Row $gap={3} style={{ alignItems: "baseline" }}>
          <Text as="h1" size="display">Projects</Text>
          <Text size="body" color="text-tertiary">{projects.length}</Text>
        </Row>

        {/* 역할 필터 — 버튼마다 해당 역할 프로젝트 개수를 함께 보여준다 */}
        <Filters role="group" aria-label="역할로 거르기">
          {FILTERS.map((key) => {
            const count =
              key === "all"
                ? projects.length
                : projects.filter((project) => project.roles.includes(key)).length;
            const label = key === "all" ? "All" : ROLE_LABELS[key];
            return (
              <Chip
                key={key}
                type="button"
                $selected={filter === key}
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {label}
                <ChipCount>{count}</ChipCount>
              </Chip>
            );
          })}
        </Filters>
      </Column>

      <Grid>
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </Grid>
    </Page>
  );
}

export default Projects;

//---------------------styled----------------//

/* 페이지 맨 아래 여백 — 상세 페이지와 같은 값 */
const Page = styled(Column)`
  justify-content: flex-start;
  padding-bottom: var(--spacing-16);
`;

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
`;

/* 필터 칩 — chip 토큰(default/selected) 사용 */
const Chip = styled.button`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--component-chip-default-padding-y) var(--component-chip-default-padding-x);
  border: none;
  border-radius: var(--component-chip-default-radius);
  font: inherit;
  font-size: var(--font-sizes-14);
  font-weight: var(--font-weights-medium);
  cursor: pointer;
  transition: background var(--motion-fast), color var(--motion-fast);
  background: ${({ $selected }) =>
    $selected ? "var(--component-chip-selected-background)" : "var(--component-chip-default-background)"};
  color: ${({ $selected }) =>
    $selected ? "var(--component-chip-selected-text)" : "var(--component-chip-default-text)"};

  &:focus-visible {
    outline: 2px solid var(--color-border-focus);
    outline-offset: 2px;
  }
`;

const ChipCount = styled.span`
  opacity: 0.7;
`;

/* 카드 격자 — 넓은 화면 3열, 중간 2열, 좁은 화면 1열 */
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-4);

  ${media.maxLg} {
    grid-template-columns: repeat(2, 1fr);
  }
  ${media.maxSm} {
    grid-template-columns: 1fr;
  }
`;
