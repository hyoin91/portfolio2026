import { useState } from "react";
import styled from "styled-components";

import Text from "../../components/ui/Text";
import ProjectCard from "../../components/project/ProjectCard";
import { Column } from "../../components/layout/Layout";
import { projects, ROLE_LABELS } from "../../data/projects";
import { sortProjects, SORT_LABELS } from "../../utils/sortProjects";
import { media } from "../../styles/media";

/* 필터 버튼 목록 — "all" + 역할 코드. 글자는 ROLE_LABELS를 그대로 쓴다 */
const FILTERS = ["all", "frontend", "publishing", "design"];

function Projects() {
  /* 지금 눌린 필터. 처음엔 전체 */
  const [filter, setFilter] = useState("all");
   /* 지금 고른 정렬. 처음엔 대표 프로젝트순 */
  const [sort, setSort] =useState("featured"); 

  /* 필터에 맞는 프로젝트만 — roles 배열에 그 역할이 들어 있으면 통과 */
  const filtered =
    filter === "all" ? projects : projects.filter((project) => project.roles.includes(filter));
   /* 거른 다음 정렬 — 필터와 정렬이 함께 적용된다 */
   const visible = sortProjects(filtered,sort);
  return (
    <Page $gap={6}>
      {/* 제목  */}
      <Column $gap={4}>

        <Text as="h1" size="display">Projects</Text>
        
        <Toolbar>
            {/* 역할 필터 — 버튼마다 해당 역할 프로젝트 개수를 함께 보여준다 */}
                 <Sorts role="group" aria-label="정렬">
          {Object.entries(SORT_LABELS).map(([key, label])=>(
            <SortButton
              key={key}
              type="button"
              $selected={sort === key}
              aria-pressed={sort === key}
              onClick={() => setSort(key)}
            >
              {label}
            </SortButton>
          ))}
          </Sorts>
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

        </Toolbar>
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

/* 필터(왼쪽) + 정렬(오른쪽). 자리가 모자라면 정렬이 아래 줄로 내려간다 */
const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
`;

/* 정렬 — 필터 칩과 헷갈리지 않게 테두리 안의 2칸 토글 */
/* 필터 칩은 파란색(brand), 정렬은 무채색 — 색으로 두 그룹을 구분한다 */
const Sorts = styled.div`
  display: inline-flex;
  padding: var(--spacing-1);
  border: 1px solid var(--color-border-default);
  border-radius: var(--border-radius-pill);
  background: var(--color-surface-primary);
`;

/* 선택된 칸 = 진한 무채색(text-primary 배경 + text-inverse 글자) — 다크에선 둘이 같이 뒤집힌다 */
const SortButton = styled.button`
  display: inline-flex;
  align-items: center;
  padding: var(--spacing-1) var(--spacing-3);
  border: none;
  border-radius: var(--border-radius-pill);
  font: inherit;
  font-size: var(--font-sizes-14);
  font-weight: var(--font-weights-medium);
  cursor: pointer;
  transition: background var(--motion-fast), color var(--motion-fast);
  background: ${({ $selected }) => ($selected ? "var(--color-text-primary)" : "transparent")};
  color: ${({ $selected }) =>
    $selected ? "var(--color-text-inverse)" : "var(--color-text-secondary)"};

  &:focus-visible {
    outline: 2px solid var(--color-border-focus);
    outline-offset: 2px;
  }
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
