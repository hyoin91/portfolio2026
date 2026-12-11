import { useParams, Link } from "react-router-dom";
import styled from "styled-components";

import Text from "../../components/ui/Text";
import Badge from "../../components/ui/Badge";
import CertBadge from "../../components/ui/CertBadge";
import Section from "../../components/common/Section";
import Breadcrumb from "../../components/common/Breadcrumb";
import { Column, Row, Wrap } from "../../components/layout/Layout";

import Troubleshooting from "../../components/project/Troubleshooting";
import Capabilities from "../../components/project/Capabilities";
import DesignPreview from "../../components/project/DesignPreview";

import { getProject, ROLE_LABELS, getCertLabel } from "../../data/projects";
import { media } from "../../styles/media";


function ProjectDetail() {
  const { id } = useParams();
  const project = getProject(id);

  if (!project) {
    return (
      <Column $gap={4}>
        <Text size="heading">프로젝트를 찾을 수 없습니다</Text>
        <Link to="/projects">목록으로</Link>
      </Column>
    );
  }

  /* 예전에 추가된 프로젝트에는 새 필드가 없을 수 있으므로 전부 기본값을 깐다 */
  const features = project.features ?? [];
  const inProgress = project.inProgress ?? [];
  const certLabel = getCertLabel(project);

  return (
    <Page $gap={8}>
      <Column $gap={2}>
        <Breadcrumb
          items={[
            {label : "Home" , to:"/"},
            {label:"Projects",to:"/projects"},
            {label: project.name},
          ]}
        />
        <TitleRow $gap={3}>
          {/* 로고가 없는 프로젝트는 제목만 나온다 */}
          {project.logo && <TitleLogo src={project.logo} alt="" />}
          <Text as="h1" size="display">{project.name}</Text>
          <Text size="body" color="text-secondary">{project.summary}</Text>
        </TitleRow>
        
        <Wrap $gap={2}>
          {project.roles.map((role) => {
            /* variant에는 코드값, 화면 글자는 ROLE_LABELS + 기여도 */
            const label = ROLE_LABELS[role] ?? role;
            const percent = project.contribution?.[role];
            return (
              <Badge key={role} variant={role}>
                {percent != null ? `${label} ${percent}%` : label}
              </Badge>
            );
          })}
          {/* 인증 받은 프로젝트만 — 역할 배지 뒤에 테두리형 태그 */}
          {certLabel && <CertBadge>{certLabel}</CertBadge>}
          <Period size="caption" color="text-tertiary">{project.period}</Period>
        </Wrap>
      </Column>

      <Section title="개요">
        <OverviewBody $gap={5}>

          <Column $gap={2}>
            <Text size="body"  >{project.description}</Text>
            {/* 상세에서만 보이는 보충 설명 — 메인 카드는 description 한 줄만 쓴다 */}
            {project.overviewNote && (
              <Text size="text" color="text-secondary">{project.overviewNote}</Text>
            )}
            <Wrap $gap={2}>
              {project.stack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </Wrap>
          </Column>
                    <OverviewTop $gap={6}>
         
             {project.introImages?.length > 0 && (
              <Intro>
                {project.introImages.map((src, index) => (
              /* 한 장을 쪼갠 그림이라 설명은 첫 조각에만. 나머지는 alt=""로 스크린리더가 건너뛴다 */  
                  <IntroImg 
                    key={src}
                    src={src} 
                    alt={index === 0 ? `${project.name} 소개 이미지` : ""} 
                    />
                ))}
              </Intro>
            )}
            {project.qrs?.length > 0 &&(
              <QrList $gap={5}>
                {project.qrs.map((qr)=>(
                   <QrBox 
                   key={qr.label}
                   href={qr.href} 
                   target="_blank" 
                   rel="noreferrer"
                   >
                    <Text size="note" weight="semibold">
                        {qr.label}
                        </Text>
                      <QrImg
                        src={qr.src} 
                        alt={`${qr.label} QR 코드`}
                      />  
                        <Text size="caption" color="text-tertiary">
                          {qr.caption}
                        </Text>
                   </QrBox>
                ))}
              </QrList>
            )}
          </OverviewTop>

          {/* 디자인·퍼블리싱 프로젝트는 intro 이미지 대신 최종 시안(PC·모바일)이 개요를 채운다 */}
          <DesignPreview design={project.finalDesign} />
        </OverviewBody>
      </Section>

      {features.length > 0 && (
        <Section id="key-features" title="주요 기능">
          <FeatureGrid>
            {features.map((feature) => (
              <FeatureCard key={feature.title} $gap={4}>
                {feature.image && (
                   <FeatureImg 
                    src={feature.image} 
                    alt={`${feature.title} 화면`} 
                    />
                )}
                  <FeatureText $gap={2}>
               
                <Column $gap={1}>
                  {/* 아직 안 끝난 기능은 제목 옆에 진행 단계 배지(status) */}
                  <ProgressHead>
                    <Text as="h3" size="body" weight="semibold">
                      {feature.title}
                    </Text>
                    {feature.status && <Badge>{feature.status}</Badge>}
                  </ProgressHead>
                  {/* «뭔지» 한 줄 — 대부분은 여기까지만 읽는다 */}
                  {feature.summary && (
                    <Text size="text" color="text-secondary">{feature.summary}</Text>
                  )}
                </Column>
                {/* «어떻게» — 궁금한 사람만 보는 짧은 구현 포인트 */}
                {feature.points?.length > 0 && (
                  <Points>
                    {feature.points.map((point) => (
                      <li key={point}>
                        <Text size="note" color="text-tertiary">{point}</Text>
                      </li>
                    ))}
                  </Points>
                )}
                </FeatureText>
              </FeatureCard>
            ))}
          </FeatureGrid>
        </Section>
      )}

      {/* 개선 중인 프로젝트만 — 주요 기능 카드와 같은 모양 + 오른쪽 위 진행 단계 배지 */}
      {inProgress.length > 0 && (
        <Section id="in-progress" title="현재 작업 중">
          <FeatureGrid>
            {inProgress.map((item) => (
              <FeatureCard key={item.title} $gap={4}>
                <FeatureText $gap={2}>
                  <Column $gap={1}>
                    <ProgressHead>
                      <Text as="h3" size="body" weight="semibold">{item.title}</Text>
                      {item.status && <Badge>{item.status}</Badge>}
                    </ProgressHead>
                    {item.summary && (
                      <Text size="text" color="text-secondary">{item.summary}</Text>
                    )}
                  </Column>
                  {item.points?.length > 0 && (
                    <Points>
                      {item.points.map((point) => (
                        <li key={point}>
                          <Text size="note" color="text-tertiary">{point}</Text>
                        </li>
                      ))}
                    </Points>
                  )}
                </FeatureText>
              </FeatureCard>
            ))}
          </FeatureGrid>
        </Section>
      )}

      {/* 디자인·퍼블리싱 프로젝트만 — 데이터가 없으면 아무것도 안 그린다 */}
      <Capabilities items={project.capabilities} />

      <Troubleshooting projectId={project.id} />
    </Page>
  );
}

export default ProjectDetail;

//---------------------styled----------------//

/* 페이지 맨 아래 여백 — 마지막 카드가 화면 끝에 붙어 보이지 않게 */
const Page = styled(Column)`
  padding-bottom: var(--spacing-16);
`;

const TitleRow = styled(Row)`
      align-items: baseline;
      flex-wrap: wrap;          /* 이름이 길면 요약이 다음 줄로 */
      row-gap: var(--spacing-1);
      margin-top:1rem;
`;

const TitleLogo = styled.img`
  flex: 0 0 auto;
  width: var(--sizing-icon-xl);
  height: var(--sizing-icon-xl);
  border-radius: var(--border-radius-sm);
  object-fit: contain;   /* 정사각형이 아닌 로고(예술의전당 34×22)도 잘리지 않게 */
`;

const Period = styled(Text)`
  align-self: center;
`;

/* 이미지 + 설명을 나란히. 좁아지면 세로로 쌓는다 */
/* 이미지 위 · 글 아래. 설명이 짧아서 옆에 나란히 두면 공간이 많이 남는다 */
const OverviewBody = styled(Column)``;

/* 화면들(왼쪽) + QR(오른쪽) */
const OverviewTop = styled(Row)`
  align-items: flex-start;
`;

/* QR 묶음 — 오른쪽 끝에 붙인다. 휴대폰에선 QR을 찍을 수 없으니 숨김 */
const QrList = styled(Row)`
  flex: 0 0 auto;
  margin-left: auto;

  ${media.maxSm} {
    display: none;
  }
`;

/* QR 한 칸 — 이미지  제목  설명. a 태그라 클릭해도 이동한다 */
const QrBox = styled.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-1);
  color: inherit;
  text-decoration: none;
`;

const QrImg = styled.img`
  width: 100px;
  height: 100px;
  border-radius: var(--border-radius-sm);
  border: 1px solid var(--color-border-default);
`;

const QrPlaceholder = styled.div`
  width: 120px;
  height: 120px;
  display: grid;
  place-items: center;
  border-radius: var(--border-radius-sm);
  border: 1px dashed var(--color-border-default);
  background: var(--color-surface-secondary);
`;
/* 좌우로 쪼갠 그림을 틈 없이 붙인다.
   모서리·테두리는 이미지가 아니라 바깥 상자에 줘야 이음새에 선이 안 생긴다 */
const Intro = styled.div`
  flex: 1;
  min-width: 0;
  max-width: 480px;
  display: flex;
  gap:7px;

  overflow: hidden;   /* 안쪽 이미지의 각진 모서리를 둥근 테두리에 맞춰 잘라낸다 */
`;

const IntroImg = styled.img`
  display: block;   /* img 아래에 생기는 글자 기준선 틈 제거 */
  min-width: 0;
  border-radius: var(--border-radius-md);
 // border: 1px solid var(--color-border-default);
`;

/* 이미지(왼쪽) + 글(오른쪽), 세로 가운데 정렬 */
const FeatureCard = styled(Row)`
  align-items: center;
  background: var(--color-surface-primary);
  border: 1px solid var(--color-border-default);
  border-radius: var(--border-radius-md);
  padding: var(--spacing-4);

  /* 휴대폰: 이미지 45% 옆에 글을 두면 한 줄에 서너 글자 — 이미지 위 · 글 아래로 */
  ${media.maxXs} {
    flex-direction: column;
    align-items: stretch;
  }
`;
/* 세로로 긴 홍보 이미지에서 가운데 UI만 잘라 보여준다.
   위쪽 홍보 문구는 카드 제목과 겹치므로 잘려도 된다 (<img>판 background-size: cover) */
const FeatureImg = styled.img`
  display: block;
  flex: 0 0 45%;   /* 카드 폭의 45% 고정 — 글이 길어도 이미지가 줄어들지 않게 */
  width: 45%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  object-position: center 75%;   /* 정사각형일 때 세 이미지의 강조 UI가 모두 들어오는 위치 */
  border-radius: var(--border-radius-sm);
  border: 1px solid var(--color-border-default);

  ${media.maxXs} {
    flex: none;
    width: 100%;
    aspect-ratio: 4 / 3;
  }
`;

/* 이미지 옆의 남은 폭을 전부 쓰고, 긴 글이 카드 밖으로 밀려나지 않게 */
const FeatureText = styled(Column)`
  flex: 1;
  min-width: 0;
`;


const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-3);

  ${media.maxSm} {
    grid-template-columns: 1fr;
  }
`;

/* 제목(왼쪽) + 진행 단계 배지(오른쪽 위). 제목이 길면 배지는 줄어들지 않고 제목이 줄바꿈된다 */
const ProgressHead = styled(Row)`
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--spacing-2);

  /* 배지가 없을 땐 제목이 last-child가 되므로 «두 번째 칸»만 집는다 */
  & > :nth-child(2) {
    flex-shrink: 0;
  }
`;

/* 구현 포인트 — 점(·)으로 시작하는 짧은 목록 */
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
