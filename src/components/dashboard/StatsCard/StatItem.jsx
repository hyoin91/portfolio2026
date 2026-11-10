import styled from "styled-components";
import Icon from "../../ui/Icon";
import Text from "../../ui/Text";
import { Column, Row } from "../../layout/Layout";

function StatItem({ icon, value, label }) {
  return (
    <Item>
      <TopRow $gap={1}>
        <Icon component={icon} size="sm" color="brand-primary" />
        <Value size="display">{value}</Value>
      </TopRow>
      <Label color="text-secondary">
        {label}
      </Label>
    </Item>
  );
}

export default StatItem;

//---------------------styled----------------//
const Item = styled(Column)`
  &:not(:last-child) {
   // border-right: 1px dashed var(--color-border-default);
  }
`;

const TopRow = styled(Row)`
  align-items: baseline;

`;

/* 큰 숫자 — 줄 높이를 글자 크기에 딱 맞춘다(100%).
   기본값(normal)이면 48px 글자에 위아래로 빈 줄 공간이 붙어 라벨과 멀어진다 */
const Value = styled(Text)`
  line-height: var(--component-stat-value-line-height);
`;

/* 숫자와 라벨 사이 간격 */
const Label = styled(Text)`
  
`;
