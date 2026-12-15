import { createGlobalStyle } from "styled-components";
import { media } from "./media";
import "./tokens.css";
import "./reset.css";

const GlobalStyle = createGlobalStyle`
  body {
    background: var(--color-background-page);
    color: var(--color-text-primary);
    font-family: var(--font-families-base), var(--font-families-fallback);
    /* 한글이 단어 중간(레이|아웃)에서 끊기지 않게 — 띄어쓰기 단위로만 줄바꿈.
       공백 없는 긴 영문·URL은 overflow-wrap이 상자 끝에서 잘라 넘치지 않게 한다 */
    word-break: keep-all;
    overflow-wrap: anywhere;
    transition:
      background-color var(--motion-normal),
      color var(--motion-normal);
  }

  /* 장식(About 업무방식의 블러 덩어리 등)이 화면 밖으로 나가도 가로 스크롤이 안 생기게 화면 끝에서 자른다.
     - body가 아니라 #root: body에 걸면 브라우저가 화면 전체 설정으로 넘겨 버려 폭 계산이 그대로 남는다
     - hidden이 아니라 clip: hidden은 안쪽의 position: sticky를 망가뜨린다 */
  #root {
    overflow-x: clip;
  }

  /* 휴대폰에선 카드 안쪽 여백 24 -> 16. 토큰 값 하나만 덮어써서
     이 토큰을 쓰는 모든 카드(Section·ProjectCard·ProfileCard)가 함께 줄어든다 */
  ${media.maxXs} {
    :root {
      --component-card-default-padding: var(--spacing-4);
    }
  }

  ::selection {
    background: var(--color-brand-soft);
    color: var(--color-text-primary);
  }
`;

export default GlobalStyle;