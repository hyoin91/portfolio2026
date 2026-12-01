import styled, { css } from "styled-components";
import Text from "../ui/Text";
import { Column } from "../layout/Layout";
import { media } from "../../styles/media";

/* 개요 이미지 — 몇 장이든 finalDesign.images 배열로 받는다.
   배치(wrap)와 이미지 크기(img)는 finalDesign.variant가 정한다. 안 적으면 design
   design: 세로로 긴 시안. 높이를 맞춰 나란히
   screenshot: 가로로 넓은 캡처. 폭 기준으로 나란히
   gallery: 여러 장. 2열 그리드, 4:3으로 위쪽만 (전체는 클릭해서 원본으로) */

   const ROW = css`
    display:flex;
    align-items:flex-start;
    gap:var(--spacing-4);
   `;

   const VARIANTS = {
    design:{
       wrap:ROW,
       img:css`
        height:560px;
        width:auto;
        max-width :100%;
        ${media.maxSm}{height:400px;}
       `,
    },
    screenshot:{
      wrap:ROW,
      img:css`
        width:100%;
        max-width: 500px;
        height: auto;
      `,
    },
    gallery:{
       wrap: css`
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--spacing-4);
        /* Figure의 align-items: center 때문에 이미지가 칸 폭을 못 채우는 걸 막는다 */
         & > figure { align-items: stretch; }
        ${media.maxSm}{ grid-template-columns: 1fr; }
        `,
        img:css`
         width: 100%;
        aspect-ratio: 4 / 3;
        object-fit: cover;
        object-position: top;
        `,
    }
   };


function DesignPreview({ design }) {
  if (!design?.images?.length) return null;
  const variant =  design.variant ?? "design";

  return (
    <Column $gap={2}>
      <Views $variant={variant}>
        {design.images.map((image)=>(
           <View
            key={image.src}
            image={image}
            variant={variant}
           />
        ))}
      </Views>
      {design.note && (
        <Text size="note" color="text-tertiary">{design.note}</Text>
      )}
    </Column>
  );
}

/* 이미지 한 장 — 원본 링크 + 아래 캡션(있을 때만) */
function View({ image, variant}) {
  return (
    <Figure>
      <ImgLink href={image.src} target="_blank" rel="noreferrer">
        <Img src={image.src} alt={image.alt ?? image.caption ?? ""} loading="lazy" $variant={variant}/>
      </ImgLink>
      {image.caption &&(
        <Text as="figcaption" size="caption" color="text-tertiary">{image.caption}</Text>
      )}
    </Figure>
  );
}

export default DesignPreview;

//---------------------styled----------------//

/* 배치는 variant가 정한다 — design·screenshot은 나란히, gallery는 그리드 */
const Views = styled.div`
 ${({$variant})=> VARIANTS[$variant].wrap}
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

const Img = styled.img`
  display: block;
  object-fit: contain;   /* 폭이 부족해 줄어들어도 찌그러지지 않게 */

 ${({$variant})=>VARIANTS[$variant].img}
`;
