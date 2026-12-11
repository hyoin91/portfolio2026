import styled from "styled-components";
import {Link} from "react-router-dom";
import Avatar from "../ui/Avatar";
import Nav from "./Nav";
import ThemeToggle from "../ui/ThemeToggle"
import {media} from"../../styles/media"
import logoSrc from "../../assets/images/brand/logo.svg"

function Header(){

    return(
<Wrapper>
 <Logo src={logoSrc} alt="로고이미지" />
 <RightWrap>
    <Nav/>
    <ThemeToggle/>
    <Avatar/>
 </RightWrap>

</Wrapper>
        
    );
}
export default Header;
//---------------------styled----------------//
const Logo = styled.img`
    width: var(--sizing-avatar-md);
    height: var(--sizing-avatar-md);
    ${media.maxSm}{
        margin-right: auto;   /* 토글·아바타를 오른쪽 끝으로 민다 */
    }
`;

const Wrapper =  styled.section`
    width:100%;
    display: flex ;
    justify-content: space-between;
    align-items: center;

    /* 좁은 화면: 1줄 = 로고 ……… 토글·아바타 / 2줄 = 메뉴(가로 꽉 차게) */
    ${media.maxSm}{
        flex-wrap: wrap;
        gap: var(--spacing-3);
    }
`;
const RightWrap =  styled.div`
    display: flex;
    align-items: center;
    gap:12px;

    /* 상자를 없애 Nav·토글·아바타를 Wrapper의 직접 자식으로 꺼낸다 → Nav만 order로 아랫줄에 보낼 수 있다 */
    ${media.maxSm}{
        display: contents;
    }
`;