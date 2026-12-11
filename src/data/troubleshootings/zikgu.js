/* 찍구(zikgu) 트러블슈팅. 원문: 내 PC 의 트러블슈팅.md
   배열 순서가 곧 노출 순서. id 는 말로 짓는다(URL 이 된다). */
const zikgu = [
  {
    id: "background-favorite-sync",
    date: "2026-12-08",
    no: null,
    title: "알림을 눌러도 찜에 상품이 없던 문제",
    area: "Context API · 서버 상태 동기화",
    summary: "서버가 «뒤에서» 만든 찜을 앱이 몰라, 앱을 껐다 켜야 보이던 문제",
    feature: "공유로 찜 예약 — 알리에서 공유한 상품을 서버가 찾아 찜하고 푸시로 알림",

    problem:
      "알리 앱에서 공유한 상품은 서버가 몇 분 뒤 찜에 담고 «담겼어요» 푸시를 보낸다. 그런데 앱을 켜 둔 상태로 그 푸시를 누르면 찜 목록에 상품이 없고 하트도 꺼져 있었다. 앱을 완전히 껐다 켜야 보였다.",

    investigationIntro: "실제로 쓰다가 발견해 제보했고, 찜 목록을 «언제» 서버에서 받는지 따라갔다.",
    investigation: [
      "찜 목록(트리)은 문서가 처음 열릴 때 한 번 받는다",
      "그 뒤에는 «내가» 담거나 지울 때만 다시 받는다",
      "공유 찜은 서버가 스스로 만든다 → 앱 입장에선 아무 일도 없었으니 다시 받을 이유가 없었다",
      "앱을 다시 켜면 문서가 새로 열려 처음 받기가 다시 일어나므로 그때만 보였다",
    ],

    cause: [
      "찜 목록을 «내 행동» 이 있을 때만 갱신해서, 서버가 만든 변화를 받을 길이 없었다",
    ],

    solution: [
      {
        text: "상품 알림을 눌렀을 때, 그리고 화면이 다시 보일 때(마지막으로 받은 지 1분 이상) 찜 목록을 다시 받게 했다.",
        lang: "diff",
        code: `+// ① 상품 알림 탭 ② 화면 복귀(1분+) 때 트리를 다시 받는다
+useEffect(() => {
+  const off = onAppEvent("app:deeplink", (e) => {
+    if (e.public_id && canRefetch()) refetchTree();
+  });
+  return off;
+}, [refetchTree]);`,
        note: "실제 코드는 화면 복귀(visibilitychange) 처리와 «1분이 지났나» 확인까지 함께 들어 있다(요약).",
      },
      {
        text: "단, 폴더 순서를 막 옮겨서 아직 서버에 저장 중이면 건너뛴다. 이때 받으면 옛 서버 값이 방금 옮긴 자리를 덮는다. 그리고 «저장 예약됨» 과 «저장 중» 을 하나의 깃발로 세던 것을 둘로 나눴다.",
        lang: "diff",
        code: `-const layoutBusy = useRef(false);
+const layoutScheduled = useRef(false); // 타이머로 예약됨 — 다음 변화가 오면 취소된다
+const layoutSaving = useRef(0);        // 실제로 서버에 보내는 중인 수`,
        note: "하나로 세면, 첫 로드 때 잡혔다가 곧바로 취소된 예약이 «저장 중» 으로 남아 다시 받기가 영영 막혔다. 화면 자동 검사가 이 경우를 잡았다.",
      },
    ],

    contribution: [
      { who: "본인", text: "실사용 중 증상 발견 · 재현 조건(앱을 켜 둔 상태) 정리 · 제보" },
      { who: "AI", text: "갱신 시점 분석 · 다시 받기와 저장 충돌 방지 구현 · 자동 화면 검사 작성" },
      { who: "백엔드", text: "공유 찜 예약 흐름(서버가 뒤에서 찜 생성) 명세 제공" },
    ],

    result:
      "앱을 켜 둔 채로 «담겼어요» 알림을 누르면 바로 찜 목록과 하트에 상품이 보인다. 폴더를 옮기는 중에는 갱신이 끼어들지 않는다.",
    verification: [
      { who: "본인", text: "운영 배포 후 화면 확인(dist-20261207b)" },
      { who: "AI", text: "자동 화면 검사 3단계 — 알림 탭 · 화면 복귀 · 저장 중 건너뛰기" },
    ],
    tech: ["Context API", "useRef", "visibilitychange", "WebView 브리지"],
    lessons: [
      "«내가 바꿀 때만 갱신» 은 서버가 스스로 데이터를 만드는 순간 깨진다",
      "다시 받기는 공짜가 아니다 — 아직 저장 안 된 로컬 변경을 덮을 수 있다",
      "상태 깃발 하나에 두 가지 뜻(예약 · 진행 중)을 담으면 한쪽이 취소될 때 거짓말을 한다",
    ],
  },

  {
    id: "fresh-bundle-search-focus",
    date: "2026-12-08",
    no: null,
    title: "새 버전 교체가 검색 탭에서만 영원히 미뤄지던 문제",
    area: "배포 · 브라우저 포커스",
    summary: "«입력 중이면 미룬다» 규칙이 자동 커서가 있는 검색 탭을 영원히 입력 중으로 본 문제",
    feature: "배포 뒤 옛 화면 자동 교체 — 하단 탭을 누를 때 새 버전으로 이동",

    problem:
      "앱을 오래 켜 두는 사용자는 배포가 나가도 옛 화면을 계속 본다. 그래서 하루 한 번 새 버전을 확인하고, 사용자가 화면을 쓰지 않는 순간에 교체하도록 만들었다. 그런데 검색 탭에 들어가면 교체가 한 번도 일어나지 않았다.",

    investigationIntro: "«쓰지 않는 순간» 을 판단하는 조건을 하나씩 확인했다.",
    investigation: [
      "교체를 미루는 조건은 셋 — 화면이 안 보임 · 창(모달)이 열림 · 글자 입력 중",
      "입력 중인지는 지금 포커스가 입력 칸에 있는지(document.activeElement)로 판단한다",
      "검색 탭은 들어가자마자 입력 칸에 자동으로 커서를 둔다(autoFocus)",
      "→ 검색 탭에 있는 동안은 아무것도 안 쳐도 늘 «입력 중» 이었다",
    ],

    cause: [
      "하단 탭 누르기와 화면 복귀에 같은 «쓰지 않는 순간» 조건을 썼다",
      "하단 탭을 누른 것 자체가 «이 화면을 떠난다» 는 뜻인데도 입력 칸을 확인하고 있었다",
    ],

    solution: [
      {
        text: "조건에 «입력 칸을 볼지» 를 고를 수 있게 하고, 하단 탭 누르기에서는 입력 칸을 보지 않게 했다.",
        lang: "diff",
        code: `-function idleNow(): boolean {
+function idleNow({ typing = true }: { typing?: boolean } = {}): boolean {
   if (document.visibilityState !== "visible") return false;
   if (document.querySelector('[role="dialog"][aria-modal="true"], dialog[open]')) return false;
+  if (!typing) return true; // 탭을 누른 순간 이 화면을 떠난다 — 입력 칸은 어차피 사라진다
   const el = document.activeElement;`,
        note: "오래 자리를 비웠다가 돌아온 경우(화면 복귀)에는 그대로 입력 칸을 본다. 쓰던 글이 새로고침으로 날아가면 안 되기 때문이다.",
      },
    ],

    contribution: [
      { who: "백엔드", text: "«배포 뒤 떠 있던 옛 판 교체» 기능 요청" },
      { who: "AI", text: "교체 규칙 구현 · 자동 검사에서 검색 탭 예외 발견 · 조건 분리" },
      { who: "본인", text: "교체 시점(하단 탭 · 30분 복귀) 결정 · 배포 · 운영 반영 확인" },
    ],

    result:
      "어느 탭에 있든 다음 하단 탭을 누르면 새 버전으로 바뀐다. 같은 버전으로는 한 번만 시도해 무한 새로고침도 없다.",
    verification: [
      { who: "AI", text: "운영 빌드로 자동 화면 검사 7단계 통과(교체 · 미룸 · 한 번만)" },
      { who: "본인", text: "다음 배포(dist-20261208)에서 실기기로 실제 교체 확인 예정" },
    ],
    tech: ["document.activeElement", "visibilitychange", "localStorage", "배포 전략"],
    lessons: [
      "«사용자가 쓰는 중인가» 같은 판단은 화면마다 예외가 있다 — autoFocus 하나가 규칙을 무력화한다",
      "같은 조건 함수를 여러 상황에 쓸 때는 상황마다 «무엇을 볼지» 를 고를 수 있어야 한다",
    ],
  },

  {
    id: "negative-margin-layout",
    date: "2026-12-08",
    no: null,
    title: "간격을 지우니 두 줄이 겹치던 레이아웃",
    area: "CSS Flexbox · 레이아웃 구조",
    summary: "음수 마진으로 간격을 «당겨» 맞춘 구조 때문에 gap 을 바꾸면 요소가 겹치던 문제",
    feature: "행사 탭 «지금 진행 중» 카드 · 홈 날씨 카드",

    problem:
      "행사 카드에서 «쓰러 가기를 누르면…» 안내 줄과 «쿠폰 현황» 제목 사이 간격을 줄이려고 부모의 gap 과 padding 을 지웠더니, 두 줄이 붙다 못해 겹쳐 보였다. position: absolute 나 line-height 때문인 줄 알았다.",

    investigationIntro: "스타일이 아니라 구조 문제라고 보고, 부모와 자식의 간격 값을 같이 봤다.",
    investigation: [
      "부모(Body)는 블록끼리 24px 씩 떼는 flex 컨테이너였다",
      "안내 줄도 «블록 하나» 로 같은 상자에 들어 있어서 아래와 24px 가 벌어졌다",
      "이걸 좁히려고 안내 줄에 margin-bottom: -12px 를 줘서 «24 - 12 = 12» 로 보이게 했다",
      "→ gap 을 지우면 «0 - 12 = -12px», 즉 겹친다",
    ],

    cause: [
      "간격 두 종류(안내 ↔ 블록, 블록 ↔ 블록)를 컨테이너 하나의 gap 과 음수 마진으로 억지로 맞췄다",
    ],

    solution: [
      {
        text: "블록들만 따로 상자(Blocks)로 묶어, 간격 하나를 숫자 하나가 책임지게 했다.",
        lang: "diff",
        code: `   <Body>                       {/* gap 24 → 12 : 안내 ↔ 블록 묶음 */}
     <GoNote>…</GoNote>         {/* margin: 0 0 -12px → 0 */}
+    <Blocks>                   {/* gap 24 : 블록 ↔ 블록 */}
       {watch}
       {details}
+    </Blocks>
   </Body>`,
        note: "홈에서도 같은 병이 있었다 — 날씨 카드가 margin-bottom: -12px 로 아래 «가격 비교 기준» 줄을 당기고 있었다. 날씨 + 기준 줄 + 선반을 묶음 상자로 나눠 같은 방법으로 고쳤다.",
      },
    ],

    contribution: [
      { who: "본인", text: "간격 조정 중 이상 발견 · «스타일이 아니라 구조를 바꿔야 한다» 판단 · 홈 레이아웃 직접 수정" },
      { who: "AI", text: "음수 마진 원인 지목 · 묶음 컨테이너 구조 제안" },
    ],

    result:
      "안내 줄 간격은 Body 의 gap, 블록 사이 간격은 Blocks 의 gap 만 바꾸면 된다. 어느 값을 지워도 겹치지 않는다.",
    verification: [
      { who: "본인", text: "개발 서버에서 행사 탭 · 홈 간격 확인" },
    ],
    tech: ["Flexbox gap", "styled-components", "레이아웃 설계"],
    lessons: [
      "음수 마진은 «지금 숫자» 에 기대는 땜질이다 — 옆의 값이 바뀌는 순간 깨진다",
      "간격의 종류가 둘이면 컨테이너도 둘이어야 한다",
      "조건부로 안 그릴 요소는 빈 태그로 남기지 말고 아예 렌더하지 않는다",
    ],
  },
];

export default zikgu;
