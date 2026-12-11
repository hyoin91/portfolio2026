import styled from "styled-components";
import { Clock, Folder, Accessibility } from "lucide-react";
import StatItem from "./StatItem";
import { RowBetween } from "../../layout/Layout";
import {media}from "../../../styles/media"
import { getCertCount,projects } from "../../../data/projects";

const stats = [
  { icon: Clock, value: "3+", label: "Years" },
  { icon: Folder, value: projects.length , label: "Projects" },
  { icon: Accessibility, value:getCertCount("WA"), label: "WCAG" },
];

function Stats() {
  return (
    <Wrapper>
      {stats.map((stat) => (
        <StatItem
          key={stat.label}
          icon={stat.icon}
          value={stat.value}
          label={stat.label}
        />
      ))}
    </Wrapper>
  );
}

export default Stats;

//---------------------styled----------------//
const Wrapper = styled(RowBetween)`
  width: 280px;
  ${media.maxSm}{
    width:220px;
  }
  /* 휴대폰: 가로로 퍼뜨리지 않고 오른쪽 끝에 모은다 */
  ${media.maxXs}{
    width: auto;
    align-self: flex-end;
    gap: var(--spacing-6);
  }
`;
