import styled from "styled-components";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

import Text from "../ui/Text";
import Icon from "../ui/Icon";
import Badge from "../ui/Badge";
import Section from "../common/Section";
import { Column, Row } from "../layout/Layout";
import { getTroubleshootings } from "../../data/troubleshootings";
import { media } from "../../styles/media";

/* 영역 태그 색 — 역할 배지(Front/Publishing/Design)의 옅은 배경 3가지를 순서대로 돌려 쓴다.
   4번째 항목은 다시 첫 번째 색 (index % 3) */
const AREA_VARIANTS = ["frontend", "publishing", "design"];

/* 본문이 길어서 한 건이 곧 한 페이지다. 여기서는 고를 수 있을 만큼만 보여준다 */
function Troubleshooting({ projectId }) {
  const items = getTroubleshootings(projectId);

  if (items.length === 0) return null;

  return (
    <Section title="트러블슈팅">
      <Column $gap={2}>
        {items.map((item, index) => (
          <ItemLink
            key={item.id}
            to={`/projects/${projectId}/troubleshooting/${item.id}`}
          >
            <Column $gap={1}>
              <Text as="h3" size="body" weight="semibold">
                {item.title}
              </Text>
              <Text size="text" color="text-secondary">
                {item.summary}
              </Text>
            </Column>

            <Meta $gap={2}>
              <Badge variant={AREA_VARIANTS[index % AREA_VARIANTS.length]}>
                {item.area}
              </Badge>
              <Icon component={ChevronRight} size="md"  strokeWidth={1.5} color="text-secondary" />
            </Meta>
          </ItemLink>
        ))}
      </Column>
    </Section>
  );
}

export default Troubleshooting;

//---------------------styled----------------//

const ItemLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
  background: var(--color-surface-primary);
  border: 1px solid var(--color-border-default);
  border-radius: var(--border-radius-md);
  padding: var(--spacing-3) var(--spacing-4);
  transition: border-color var(--motion-fast);

  &:hover {
    border-color: var(--color-border-focus);
  }
`;

const Meta = styled(Row)`
  align-items: center;
  flex: 0 0 auto;

  ${media.maxSm} {
    /* 좁은 화면에서는 영역 태그를 접고 화살표만 남긴다 */
    > *:first-child {
      display: none;
    }
  }
`;
