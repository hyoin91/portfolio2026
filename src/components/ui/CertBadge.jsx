import styled from "styled-components";
import { BadgeCheck } from "lucide-react";

import Text from "./Text";
import Icon from "./Icon";

/* 인증 태그 — WA 인증처럼 «결과물이 받은 인정»을 보여준다.
   역할 배지(Badge, 옅은 배경 = 내가 맡은 분야)와 구분되게 테두리형 + 체크 아이콘으로 만든다 */
function CertBadge({ children, icon = BadgeCheck }) {
  return (
    <Wrap size="caption" weight="medium">
      <Icon component={icon} size="xs" color="brand-primary" strokeWidth={2} />
      {children}
    </Wrap>
  );
}

export default CertBadge;

//---------------------styled----------------//

/* 크기·모서리는 Badge와 같은 토큰 — 한 줄에 나란히 놓여도 높이가 맞는다 */
const Wrap = styled(Text)`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-1);
  padding: var(--component-badge-padding-y) var(--component-badge-padding-x);
  padding-left: calc(var(--component-badge-padding-x) - 2px);
  border-radius: var(--component-badge-radius);
  border: 1px solid var(--color-brand-primary);
  color: var(--color-brand-primary);
  white-space: nowrap;
`;
