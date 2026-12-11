import styled from "styled-components";
import { Outlet } from "react-router-dom"; //액자틀처럼
import Header from "./Header";
import ScrollToTop from "./ScrollToTop";
import { media } from "../../styles/media";


function MainLayout(){

    return(
        <Wrapper>
            <ScrollToTop/>
            <Header/>
            <Content>
                <Outlet/>
            </Content>
        </Wrapper>
    );
}


export default MainLayout;

 //-------------Styled----------------//

const Wrapper = styled.div`
  width: 100%;
  max-width: 1680px;   /* 아주 넓은 모니터에서 카드가 끝없이 늘어나지 않게 */
  min-height: 100vh;
  margin: 0 auto;
  padding: var(--spacing-4) var(--spacing-6) var(--spacing-8);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);   /* 헤더와 본문 사이 */

  ${media.maxXs} {
    padding: var(--spacing-3) var(--spacing-4) var(--spacing-6);
  }
`;

const Content = styled.main`
  flex: 1;
  //padding: var(--spacing-8);
`;
//---------------------styled----------------//
