import styled from "styled-components";

import Text from "../ui/Text";
import Section from "../common/Section";
import { Column, Row } from "../layout/Layout";
import { media } from "../../styles/media";

/* 디자인·퍼블리싱 프로젝트의 «작업 과정».
   기능을 보여주는 똑소비의 «주요 기능» 대신, 와이어프레임 → 시안 → 퍼블리싱 흐름을 단계별로 보여준다 */
function WorkProcess({ steps }) {
  if (!steps?.length) return null;

  return (
    <Section title="작업 과정">
      <Steps>
        {steps.map((step, index) => (
          <Step key={step.title} $gap={4}>
            {/* 번호 + 제목 + 설명 */}
            <Row $gap={3}>
              <StepNumber aria-hidden="true">{index + 1}</StepNumber>
              <Column $gap={2}>
                <Text as="h3" size="title" weight="semibold">
                  {step.title}
                </Text>
                <Text size="body" color="text-secondary">
                  {step.summary}
                </Text>
                {step.points?.length > 0 && (
                  <Points>
                    {step.points.map((point) => (
                      <li key={point}>
                        <Text size="text" color="text-tertiary">{point}</Text>
                      </li>
                    ))}
                  </Points>
                )}
              </Column>
            </Row>

            {/* 썸네일 — 누르면 원본 전체를 새 탭에서 본다 */}
            {step.images?.length > 0 && (
              <Thumbs>
                {step.images.map((image) => (
                  <Thumb key={image.caption}>
                    <ThumbLink href={image.src} target="_blank" rel="noreferrer">
                      <ThumbImg
                        src={image.src}
                        alt={`${step.title} ${image.caption}`}
                        loading="lazy"
                      />
                    </ThumbLink>
                    <Text as="figcaption" size="caption" color="text-tertiary">
                      {image.caption}
                    </Text>
                  </Thumb>
                ))}
              </Thumbs>
            )}
          </Step>
        ))}
      </Steps>
    </Section>
  );
}

export default WorkProcess;

//---------------------styled----------------//

/* 단계 사이를 가는 선으로 나눈다 */
const Steps = styled.ol`
  list-style: none;
  padding: 0;
  margin: 0;

  > li + li {
    border-top: 1px solid var(--color-border-default);
    padding-top: var(--spacing-6);
    margin-top: var(--spacing-6);
  }
`;

const Step = styled(Column).attrs({ as: "li" })``;

const StepNumber = styled.span`
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: var(--border-radius-pill);
  background: var(--color-brand-soft);
  color: var(--color-brand-primary);
  font-size: 14px;
  font-weight: var(--font-weights-semibold);
`;

/* 썸네일 나란히 — 한 장 최대 200px로 작게(누르면 원본이 열리니 미리보기면 충분하다).
   번호 폭만큼 들여서 제목과 왼쪽 선을 맞춘다. 좁은 화면에선 3등분 */
const Thumbs = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 200px));
  gap: var(--spacing-3);
  padding-left: calc(28px + var(--spacing-3));

  ${media.maxSm} {
    grid-template-columns: repeat(3, 1fr);
    padding-left: 0;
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
  //border-radius: var(--border-radius-sm);
  border: 1px solid var(--color-border-default);
  overflow: hidden;
  transition: border-color var(--motion-fast);

  &:hover {
    border-color: var(--color-border-focus);
  }
`;

/* 세로로 긴 페이지 전체 중 윗부분(헤더~첫 화면)만 보여준다 */
const ThumbImg = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: top;
`;

const Points = styled.ul`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);
  list-style: none;
  padding: 0;
  margin: 0;

  li::before {
    content: "· ";
    color: var(--color-text-tertiary);
  }
`;
