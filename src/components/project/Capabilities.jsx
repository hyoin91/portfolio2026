import styled from "styled-components";

import Text from "../ui/Text";
import Badge from "../ui/Badge";
import Section from "../common/Section";
import { Column, Row } from "../layout/Layout";
import { media } from "../../styles/media";

/* 디자인·퍼블리싱 프로젝트의 «핵심 역량».
   영역(디자인/퍼블리싱/실무 경험)마다 «무엇을 했는지» 한 줄 + 세부 한 줄만 둔다.
   어느 프로젝트에나 붙는 일반론(키 컬러 사용, 시안대로 구현 등)은 쓰지 않는다 */
function Capabilities({ items }) {
  if (!items?.length) return null;

  return (
    <Section title="핵심 역량">
      <List>
        {items.map((item) => (
          <Item key={item.area}>
            {/* (영역 배지) 한 줄 요약 / 세부 / (있으면) 썸네일 */}
            <Column $gap={3}>
              <Column $gap={1}>
                <TitleRow $gap={2}>
                  {/* 배지 색은 데이터의 badge 값 — Badge variant(frontend/publishing/design)를 그대로 쓴다 */}
                  <Badge variant={item.badge ?? "default"}>{item.area}</Badge>
                  <Text as="h3" size="body" weight="semibold">{item.title}</Text>
                </TitleRow>
                <Text size="text" color="text-secondary">{item.detail}</Text>
              </Column>

              {/* 썸네일 묶음(와이어프레임 / 디자인 시안 …) — 묶음마다 이름 + 이미지 줄.
                  누르면 원본 전체를 새 탭에서 본다 */}
              {item.imageGroups?.length > 0 && (
                <Groups>
                  {item.imageGroups.map((group) => (
                    <Column key={group.label} $gap={2}>
                      <Text size="note" weight="semibold" color="text-secondary">
                        {group.label}
                      </Text>
                      <Thumbs>
                        {group.images.map((image) => (
                          <Thumb key={image.caption}>
                            <ThumbLink href={image.src} target="_blank" rel="noreferrer">
                              {/* crop: false인 묶음(인증서 등)은 잘라내지 않고 전체를 보여준다 */}
                              <ThumbImg
                                src={image.src}
                                alt={`${group.label} ${image.caption}`}
                                loading="lazy"
                                $crop={group.crop !== false}
                              />
                            </ThumbLink>
                            <Text as="figcaption" size="caption" color="text-tertiary">
                              {image.caption}
                            </Text>
                          </Thumb>
                        ))}
                      </Thumbs>
                    </Column>
                  ))}
                </Groups>
              )}
            </Column>
          </Item>
        ))}
      </List>
    </Section>
  );
}

export default Capabilities;

//---------------------styled----------------//

/* 영역 사이를 가는 선으로 나눈다 */
const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;

  > li + li {
    border-top: 1px solid var(--color-border-default);
    padding-top: var(--spacing-4);
    margin-top: var(--spacing-4);
  }
`;

const Item = styled.li``;

/* 배지 + 제목 한 줄. 좁은 화면에서 제목이 길면 배지 아래로 넘어간다 */
const TitleRow = styled(Row)`
  align-items: center;
  flex-wrap: wrap;
`;


/* 묶음끼리 나란히(넓은 화면) — 자리가 모자라면 아래로 넘어간다 */
const Groups = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-5) var(--spacing-8);
`;

/* 썸네일 — 한 장 최대 150px. 좁은 화면에선 3등분 */
const Thumbs = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 150px));
  gap: var(--spacing-3);

  ${media.maxSm} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const Thumb = styled.figure`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-2);
  margin: 0;
  min-width: 0;
`;

const ThumbLink = styled.a`
  display: block;
  width: 100%;
  border: 1px solid var(--color-border-default);
  overflow: hidden;
  transition: border-color var(--motion-fast);

  &:hover {
    border-color: var(--color-border-focus);
  }
`;

/* 기본: 세로로 긴 페이지 전체 중 윗부분(헤더~첫 화면)만 3:4로 잘라 보여준다.
   $crop이 false면 원본 비율 그대로 전체를 보여준다 (인증서처럼 아래까지 봐야 하는 이미지) */
const ThumbImg = styled.img`
  display: block;
  width: 100%;
  ${({ $crop }) =>
    $crop &&
    `
    aspect-ratio: 3 / 4;
    object-fit: cover;
    object-position: top;
  `}
`;
