import styled from "styled-components";
import Text from "../../ui/Text";
import { Row, Column } from "../../layout/Layout";

function StateBar({roles,total}){
    return(
        <Row $gap={0}>
            {roles.map((role)=>(
                <Bar
                    key={role.role}
                    $gap={1}
                    $percent={total ? 
                        (role.count / total) *100 
                        : 0
                    }
                >
                  <Text as="span"  color="text-secondary">
                    {role.label}
                  </Text>
                  <Segment $color={role.color}>
                     <Text as="span" size="body" color="text-inverse">
                         {role.count}
                    </Text>
                  </Segment>
                </Bar>
            ))}
        </Row>
    );
}

export default StateBar;


//---------------------styled----------------//

const Bar = styled(Column)`
  flex: 1 1 ${({ $percent }) => $percent}%;
  /* 개수가 적은 역할(예: 2/30)도 라벨 글자 폭만큼은 확보 — 0이면 옆 라벨과 겹친다 */
  min-width: max-content;

  /* 라벨 오른쪽 여백 — 막대가 짧으면 "FrontDesign"처럼 옆 라벨과 붙는다 */
  & > :first-child {
    padding-right: var(--spacing-2);
  }
`;

const Segment = styled(Row)`
  align-items: center;
  justify-content: center;
  background: var(--color-${({ $color }) => $color});
  height: 3.5rem;
  border-radius: var(--border-radius-pill);
`;
