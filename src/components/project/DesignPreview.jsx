import styled from "styled-components";
import Text from "../ui/Text";
import { Column } from "../layout/Layout";

/* 개요 이미지 — 몇 장이든 finalDesign.images 배열로 받는다.
   폭은 고정(PC 400 / 모바일 120), 높이는 원본 비율 그대로 — 자르지 않는다.
   모바일 이미지는 데이터에 device: "mobile"을 적는다. 안 적으면 PC 폭.
   자리가 모자라면 다음 줄로 넘어간다. 누르면 원본이 새 탭으로 열린다 */
function DesignPreview({ design }) {
  if (!design?.images?.length) return null;

  return (
    <Column $gap={2}>
      <Views>
        {design.images.map((image) => (
          <View key={image.src} image={image} />
        ))}
      </Views>
      {design.note && (
        <Text size="note" color="text-tertiary">{design.note}</Text>
      )}
    </Column>
  );
}

/* 이미지 한 장 — 원본 링크 + 아래 캡션(있을 때만) */
function View({ image }) {
  return (
    <Figure>
      <ImgLink href={image.src} target="_blank" rel="noreferrer">
        <Img
          src={image.src}
          alt={image.alt ?? image.caption ?? ""}
          loading="lazy"
          $mobile={image.device === "mobile"}
        />
      </ImgLink>
      {image.caption && (
        <Text as="figcaption" size="caption" color="text-tertiary">{image.caption}</Text>
      )}
    </Figure>
  );
}

export default DesignPreview;

//---------------------styled----------------//

/* 나란히 놓고, 자리가 모자라면 다음 줄로 */
const Views = styled.div`
  display: flex;
  flex-wrap: wrap;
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

/* 폭만 고정, 높이는 비율대로 — 자르지 않는다 */
const Img = styled.img`
  display: block;
  width: ${({ $mobile }) => ($mobile ? 120 : 330)}px;
  max-width: 100%;   /* 화면이 400보다 좁으면 폭에 맞춰 줄어든다 */
  height: auto;
 
 ${({$mobile})=> $mobile && `
  max-height:600px;
  object-fit:cover;
  object-position:top;
  `}
`;

