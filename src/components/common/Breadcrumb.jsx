import { Link } from "react-router-dom";
import styled from "styled-components";
import { ChevronRight } from "lucide-react";

import Text from "../ui/Text";
import Icon from "../ui/Icon";

/* 상세 페이지 맨 위 경로 표시 — Home > Projects > 똑소비 > 트러블슈팅
   items = [{ label, to }]. 마지막 항목은 지금 있는 페이지라 링크 없이 글자만 */

   function Breadcrumb({items}){
    return(
        <nav area-label="현재위치">
            <List>
                {items.map((item,index)=>{
                  const isLast = index === items.length -1;
                  return(
                    <Item key={item.label}>
                        {/*첫 칸 앞에는 꺽쇠를 안 붙인다*/}
                        {index > 0 && 
                        <Icon
                            component={ChevronRight} 
                            size="xs" 
                            color="text-tertiary"
                        />}
                        {isLast ? (
                <Text size="note" weight="semibold" aria-current="page">{item.label}</Text>
              ) : (
                <CrumbLink to={item.to}>
                  <Text size="note" color="text-secondary">{item.label}</Text>
                </CrumbLink>
              )}
            </Item>
          );
        })}
      </List>
    </nav>
  );
}

export default Breadcrumb;

//---------------------styled----------------//

/* 한 줄로 나열. 좁은 화면에서 길어지면 다음 줄로 넘어간다 */

const List = styled.ol`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-1);
  list-style: none;
  padding: 0;
  margin-top:1rem;
`;

const Item = styled.li`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-1);
`;

const CrumbLink = styled(Link)`
  &:hover span {
    color: var(--color-text-primary);
  }
`;

