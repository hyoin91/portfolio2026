import styled from "styled-components";

import Text from "../ui/Text";
import { Column } from "../layout/Layout";
import { media } from "../../styles/media";

/* 개요 안에 들어가는 시안 미리보기 — PC(왼쪽) + 모바일(오른쪽).
   똑소비의 intro 이미지와 같은 자리를 디자인·퍼블리싱 프로젝트는 최종 시안이 채운다.
   페이지 전체를 스크롤 없이 한눈에 — 두 이미지를 같은 높이로 맞추고 폭은 비율대로 따라오게 한다.
   누르면 원본이 새 탭으로 열린다 */
function DesignPreview({ design }) {
  if (!design?.pc) return null;

  return (
    <Column $gap={2}>
      <Views>
        <View image={design.pc} label="PC" />
        {design.mobile && <View image={design.mobile} label="모바일" />}
      </Views>
      {design.note && (
        <Text size="note" color="text-tertiary">{design.note}</Text>
      )}
    </Column>
  );
}

/* 기기 하나 — 이미지(원본 링크) + 아래 라벨 */
function View({ image, label }) {
  return (
    <Figure>
      <ImgLink href={image.src} target="_blank" rel="noreferrer">
        <Img src={image.src} alt={image.alt ?? `${label} 시안`} loading="lazy" />
      </ImgLink>
      <Text as="figcaption" size="caption" color="text-tertiary">{label}</Text>
    </Figure>
  );
}

export default DesignPreview;

//---------------------styled----------------//

/* PC와 모바일을 위쪽 정렬로 나란히 */
const Views = styled.div`
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-4);
`;

const Figure = styled.figure`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-2);
  margin: 0;
  min-width: 0;
`;

const ImgLink = styled.a`
  display: block;
  //border-radius: var(--border-radius-sm);
  border: 1px solid var(--color-border-default);
  overflow: hidden;
  transition: border-color var(--motion-fast);

  &:hover {
    border-color: var(--color-border-focus);
  }
`;

/* 높이만 고정하고 width: auto — PC(가로로 넓음)와 모바일(세로로 긺)이
   각자 비율대로 폭이 정해져서, 두 페이지가 같은 높이로 나란히 선다 */
const Img = styled.img`
  display: block;
  height: 560px;
  width: auto;
  max-width: 100%;
  object-fit: contain;   /* 폭이 부족해 줄어들어도 찌그러지지 않게 */

  ${media.maxSm} {
    height: 400px;
  }
`;
