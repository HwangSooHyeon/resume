// Korean copy. Text is the author's own writing; keep wording changes out of code edits.
import type { ImageMetadata } from 'astro';
import P87 from '../assets/photos/P87.jpg';
import G45 from '../assets/photos/G45.jpg';
import G57B from '../assets/photos/G57B.jpg';
import kotonohaPreview from '../assets/kotonoha/social-preview.png';
import kotonohaPreviewDark from '../assets/kotonoha/social-preview-dark.png';
import G26 from '../assets/photos/G26.jpg';
import G31 from '../assets/photos/G31.jpg';
import KM100 from '../assets/photos/KM100.jpg';
import F23 from '../assets/photos/F23.jpg';
import F28 from '../assets/photos/F28.jpg';
import F33 from '../assets/photos/F33.jpg';
import koDiscover from '../assets/wooyeon/ko_discover.png';
import koDiscoverDark from '../assets/wooyeon/ko_discover_dark.png';
import koChat from '../assets/wooyeon/ko_chat.png';
import koChatDark from '../assets/wooyeon/ko_chat_dark.png';
import koStart from '../assets/wooyeon/ko_start.png';
import koStartDark from '../assets/wooyeon/ko_start_dark.png';
import rankNonstop from '../assets/ranking/technika2-nonstop.jpg';
import rankSuperSpeed from '../assets/ranking/technika2-superspeed.jpg';
import sdvxLv11 from '../assets/ranking/sdvx2-lv11.png';
import sdvxLvInf from '../assets/ranking/sdvx2-lv-inf.png';
import sdvxProfile from '../assets/ranking/sdvx2-profile.png';
import investarHome from '../assets/work/investar_home.png';
import investarBitcoin from '../assets/work/investar_bitcoin.png';
import sblLend from '../assets/work/sbl_lend.png';
import fireantHome from '../assets/work/fireant_home.png';
import fireantChart from '../assets/work/fireant_chart.png';

export type Photo = { src: ImageMetadata; alt: string };
export type Clip = { name: string; ratio: string; alt: string };
/** One employer inside the folded "what I did at work" list. */
export type WorkGroup = {
  org: string;
  meta: string;
  lead: string;
  points?: string[];
  items?: { name: string; meta: string; desc: string; points?: string[] }[];
};

export type Block =
  | { t: 'p'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'line'; text: string }
  | { t: 'quote'; text: string }
  | { t: 'pitch'; text: string }
  | { t: 'link'; href: string; label: string }
  | { t: 'details'; summary: string; groups: WorkGroup[] }
  | { t: 'photo'; src: ImageMetadata; alt: string; caption?: string }
  /** A drawn image with small text in it. With a dark version, the page shows the one that matches the colour scheme. */
  | { t: 'art'; src: ImageMetadata; dark?: ImageMetadata; anim?: { light: string; dark?: string }; alt: string; caption?: string }
  /** `frame: 'window'` is a recording of a desktop app window: its corners are rounded like the window's. */
  | { t: 'video'; name: string; dark?: string; ratio: string; alt: string; caption?: string; size?: 'column'; frame?: 'window' }
  | { t: 'duo'; video: Clip; photo: Photo; caption?: string }
  | { t: 'trio'; tall?: 'last'; items: Photo[]; caption?: string }
  | { t: 'pair'; portrait: 'first' | 'last'; items: Photo[]; caption?: string }
  | { t: 'shots'; items: Photo[]; caption?: string }
  | { t: 'strip'; items: Photo[]; caption?: string }
  | { t: 'numbers'; from: string; to: string; spoken: string; label: string }
  | { t: 'graph'; from?: string; caption: string }
  /** Phone screens. An item with a `dark` capture or clip shows the one that matches the colour scheme. */
  | { t: 'screens'; size?: 'small'; items: ({ src: ImageMetadata; dark?: ImageMetadata; alt: string } | { video: string; dark?: string; alt: string })[]; caption?: string };
export type Chapter = { num: number; title: string; opener?: string; blocks: Block[] };

export const hero = {
  // Two phrases: on a narrow screen the line breaks between them, never inside one.
  headline: ['빠르진 않아도,', '쉼 없이.'],
  intro: '개발자이자 소설가의 길을 걷고 있는 황수현입니다.',
  read: '이야기 읽기',
  resume: '경력만 보기',
  videoAlt: '안개가 깔린 피레네의 아침 길',
};

export const chapters: Chapter[] = [
  {
    num: 1,
    title: "창작을 하고 싶었던 소년",
    blocks: [
      { t: 'p', text: "어릴 적 제 취미 중 큰 부분을 차지했던 것은 독서였습니다. 종류를 가리지 않고 즐겼지만, 그중 판타지 소설을 제일 좋아했습니다. 초등학교 3학년 무렵 해리포터를 시작으로, 반지의 제왕과 같은 명작들을 탐독했죠." },
      { t: 'p', text: "그 후 친구의 추천으로 장르소설을 알게 되면서, 또 한 번 독서 삼매경에 빠졌습니다. 그 덕에 우리나라에도 외국의 유명 작가 못지않게 대단한 창작자들이 있다는 것을 깨달았고, 어느 순간 저도 그들과 같은 사람이 되고 싶은 꿈이 생겼습니다." },
      { t: 'p', text: "하지만 그 벽은 생각보다 높았습니다. 작법서들과 함께 시작해 봤지만, 큰 흐름은 잡을 수 있어도 그걸 구성하는 작은 에피소드들을 구상하는 게 어려웠습니다. 그래서 부끄럽지만, 여러 번 시도를 했음에도 완결을 내 본 적이 없었네요." },
      { t: 'p', text: "그 당시엔 재능이 없다고 생각했는데, 되돌아보면 그런 문제가 아니었습니다. 그때는 몰랐거든요. 제가 원하는 것을 이루기 위해 얼마나 많은 시간과 에너지를 쏟아야 하는지." },
    ],
  },
  {
    num: 2,
    title: "노력의 가치",
    blocks: [
      { t: 'p', text: "대학에 입학한 후 첫 2년은 헛되이 보냈습니다. 학과 공부가 저랑 맞지 않는다고 생각했죠. 그런데 남들만큼 하지도 않고 밴드나 하면서 놀기만 했으니, 어떻게 성적이 잘 나올까요. 아직도 기억납니다. 1학년 1학기 첫 성적이 3.3이었고, 그 뒤로 쭉 하향세를 탔거든요." },
      { t: 'p', text: "그런데 우스운 점은 공부 이외의 것들은 곧잘 했다는 겁니다. 밴드에서 드럼을 맡았었는데, 생전 처음 만져 보는 악기였는데도 나중에는 동아리 대표로 공연도 많이 했습니다. 또 제가 리듬게임을 좋아했었는데, 소위 세계급에서 노는 수준은 됐습니다." },
      { t: 'shots', items: [
        { src: rankNonstop, alt: 'DJMAX TECHNIKA 2 논스톱 랭킹 표. 내 순위 13위, 점수 2,333,475점. 다른 사람의 이름은 가렸습니다' },
        { src: rankSuperSpeed, alt: 'DJMAX TECHNIKA 2 슈퍼 스피드 세트 랭킹 표. 내 순위 26위, 점수 2,334,050점. 다른 사람의 이름은 가렸습니다' },
      ], caption: 'DJMAX TECHNIKA 2 세계 랭킹. 논스톱 13위, 슈퍼 스피드 세트 26위.' },
      { t: 'strip', items: [
        { src: sdvxLv11, alt: 'SOUND VOLTEX II 단위 인정 Lv.11 분석 성공 화면. 달성률 152%' },
        { src: sdvxLvInf, alt: 'SOUND VOLTEX II 단위 인정 Lv.∞ 분석 성공 화면. 새 스킬 이름 폭룡천' },
        { src: sdvxProfile, alt: 'SOUND VOLTEX II 공식 사이트의 프로필 화면. 플레이 353회, 스킬 이름 폭룡천' },
      ], caption: 'SOUND VOLTEX II의 단위 인정은 정해진 세 곡을 이어서 통과해야 받는 실력 등급입니다. 열두 단계 중 가장 높은 Lv.∞와 바로 아래 Lv.11을 같은 날 통과했습니다. 마지막 사진은 당시 공식 프로필 화면입니다.' },
      { t: 'p', text: "위 사진처럼 하려고만 하면 해낼 인내와 끈기가 있었는데도, 그 방향이 잘못됐던 거죠." },
      { t: 'p', text: "그 당시 저는 공부하기 싫다는 걸 인정하고 싶지 않았습니다. 갖은 핑계를 대며 제 자신을 속였고, 결국 군대로 도망치듯 입대했습니다." },
      { t: 'p', text: "오롯이 혼자가 되자 드디어 제 자신을 바라볼 수 있었습니다. 저는 늘 선택에 대한 책임을 피하고 외면했죠. 조금이라도 하기 싫으면 쉽게 포기하고 변명으로 일관하는 사람이었던 겁니다." },
      { t: 'p', text: "그래서 사소한 것이라도 성취해 이 패배주의적인 사고를 뜯어고쳐야겠다는 생각이 들었습니다." },
      { t: 'p', text: "때마침 저는 웹툰을 한번 그려 보고 싶다는 목표로 그림을 그리고 있었는데, 그걸 좋게 본 전우가 팀을 꾸려서 공군에서 주최하는 미술 공모전에 같이 나가 보자고 제안했습니다. 아이디어는 있는데 그걸 그려 줄 사람이 없어서요." },
      { t: 'p', text: "저는 좋은 목표가 될 것 같아 흔쾌히 수락했고, 정말 열심히 준비한 끝에 제2회 공군 아이디어 미술 공모전에서 최우수상을 받았습니다." },
      { t: 'line', text: "처음으로, 목표를 정하고 끝까지 해내 본 겁니다." },
      { t: 'p', text: "그 좋은 기억을 안고 복학한 첫 학기 성적은 1학년 1학기 때와 같았습니다. 딱히 하고 싶지 않은 공부였지만, 나름 열심히 했는데도 생각보다 낮은 결과가 나오니 힘들었죠. 원래는 그만두고 웹툰 작가나 콘셉트 아트 쪽으로 가고 싶었습니다. 부모님의 반대로 학교로 돌아갔던 거였거든요." },
      { t: 'p', text: "결국 말씀드렸죠. 이 길은 아닌 것 같으니 자퇴하겠다. 최선을 다했는데도 안 된다고 변명했어요. 그때 어머니께서 말씀하셨습니다." },
      { t: 'quote', text: "열심히 했는데 그 성적이면, 전혀 노력한 게 아니다." },
      { t: 'p', text: "그 말씀에 번개를 한 방 맞은 기분이었습니다. 과연 내가 떳떳하게 열심히 했다고 말할 수 있나. 답은 'NO'였습니다." },
      { t: 'p', text: "물론 공부를 하긴 했습니다만, 잘 거 다 자고 먹을 거 다 먹고 놀 거 다 놀면서, 어떻게 상대 평가에서 높은 점수를 받겠습니까? 심지어 당시 저는 4년 가까이 공부를 하지 않은 상태였는데 말이에요." },
      { t: 'p', text: "그래서 '밴드를 할 때만큼, 게임의 랭킹을 갱신할 때만큼, 그리고 공모전에서 상을 받았을 때만큼만 해 보자'라는 결심을 하게 되었어요. 드디어 자기 객관화가 되기 시작한 거죠." },
      { t: 'p', text: "그때부턴 누구에게든 자신 있게 말할 수 있을 정도로 최선을 다했습니다. 덕분에 한 학기 평균 학점을 4.2까지 끌어올릴 수 있었죠. 장학금도 받았고요." },
      { t: 'numbers', from: '3.3', to: '4.2', spoken: '3.3에서 4.2로', label: '한 학기 평균 학점 (4.5 만점)' },
      { t: 'p', text: "그러자 놀라운 변화가 일어났습니다. 그렇게 하기 싫던 공부가 재밌어진 겁니다. 자진해서 잠을 줄이고, 친구들을 위해 참고서를 만들고, 후배들이 익숙하지 않은 내용을 따라올 수 있게 튜터링을 하는 등, 한두 해 전만 해도 상상도 못 했던 행동을 하고 있었습니다." },
      { t: 'p', text: "제일 충격적이었던 건, 꼴도 보기 싫던 수학을 무엇보다 좋아하고 있는 절 발견했을 때입니다. 수능 수학보다 훨씬 어려운 미적분학과 공업 수학. 그걸 응용한 각종 역학과 회로 문제를 푸는 게 취미 생활보다 훨씬 즐거웠습니다. 아니, 모든 전공이 다 재밌었어요. 임베디드를 포함해서요." },
      { t: 'p', text: "그 덕에 복학할 때만 해도 졸업 어떻게 하지 고민하고 있던 저는, 4학년이 되었을 때 학과에서 배운 전공 지식들을 이용해 졸업 작품을 만들고 있었습니다. 무려 리듬게임을 말이죠! 소프트웨어뿐만 아니라 컨트롤러까지요." },
      { t: 'video', size: 'column', name: 'graduation-game', ratio: '16 / 15', alt: 'SOUND VOLTEX를 본떠 만든 졸업 작품 리듬게임을 직접 만든 컨트롤러로 플레이하는 모습', caption: '졸업 작품의 플레이 영상입니다. SOUND VOLTEX를 C#과 Unity로 클론했고 UI 디자인과 컨트롤러는 직접 만들었습니다.' },
      { t: 'p', text: "그때 깨달았죠. 어떤 걸 흥미 있어 하는 마음은 타고나는 것이 아니라 내가 선택하는 것이고, 그건 충분한 시간과 에너지를 동반한 노력을 통해 만들 수 있다는 걸 말이에요." },
    ],
  },
  {
    num: 3,
    title: "Flutter 개발자가 되기까지",
    blocks: [
      { t: 'p', text: "원래는 학사 졸업 후 대학원에 진학했는데, 여러 사정이 겹쳐 중간에 멈추고 취업을 알아봐야 하는 상황에 놓였습니다. 그때 친구가 웹 개발을 추천했고, 후배들에게 C언어를 가르칠 정도로 컴퓨터 언어에 관심이 많았던 저였기 때문에, 큰 고민 없이 웹 개발 국비 교육 과정을 신청했습니다." },
      { t: 'p', text: "그곳에서 Java와 Spring에 관해 배웠지만, 무언가 남들과는 다른 포인트가 있어야 할 것 같아, 수업에서 다루지 않던 빌드와 배포를 독학해 포트폴리오에 적용했어요." },
      { t: 'p', text: "그 후 헥토파이낸셜이라는 PG사에 백엔드 개발자로 입사했습니다. 맡은 업무는 지자체 세금을 가상계좌로 수납받는 시스템의 개발 및 유지보수였습니다. 이미 세법에 따라 완성된 프로그램이었기 때문에 추가 개발은 잘 없었지만, 기록이 파편화되어 있어서 그걸 운영 문서 하나로 정리해 유지보수 효율을 높였습니다." },
      { t: 'p', text: "아무래도 주 업무가 유지보수이다 보니, 개발자로서 실력을 더 올리기 위해 틈틈이 공부를 병행했고, 그때 Flutter를 처음 써 봤습니다. 백엔드와 달리 결과가 바로 눈앞에 보이고 재미도 있었지만, 제일 마음에 와닿았던 건 구글이 직접 개발한 프레임워크라 전망이 좋다는 거였죠." },
      { t: 'p', text: "그러던 중 유명 IT 회사에서 진행하는 코딩 부트캠프에 도전하기 위해 퇴사를 했습니다. 실력을 더 키우고 싶은데 지금 환경에선 어려울 것 같았거든요." },
      { t: 'p', text: "솔직히 엄청 고민했죠. 제가 다니던 곳은 전망이 좋은 곳이었고, 계속 있으면 먹고살 걱정은 할 필요가 없었기 때문이었어요. 하지만 그것보다 개발자로서의 자아실현이 더 중요하다고 생각해, 과감하게 선택하기로 결심했어요." },
      { t: 'p', text: "그 선발 과정인 프리코스에서 많은 걸 배웠어요. 제 생각엔 이때부터 제대로 된 개발자가 된 것 같아요. 테스트를 하는 법부터 가독성을 높이고 코드 줄 수를 줄이는 법까지 많은 테크닉을 익혔거든요. 그 덕에 아키텍처 패턴과 TDD를 적용할 줄 알게 되었죠." },
      { t: 'p', text: "그 뒤 전부터 마음이 가던 Flutter로 방향을 정했습니다. 프리코스에서 익힌 것들을 적용하며 더 깊이 공부했고, 모바일 앱 개발자로 새로운 회사에 입사할 수 있었습니다." },
      { t: 'p', text: "2023년 봄, 공매도 관련 핀테크 기업 디렉셔널에 들어가 2년 동안 프론트엔드 개발자로서 경력을 쌓았습니다. 암호화폐 정보 앱의 전반적인 개선 및 해외 출시를 준비했고, 주식 대차 중개 앱과 공매도 정보 앱은 대부분을 도맡아서 진행했습니다. 모두 제가 관심 있는 분야라 재밌게 작업했습니다." },
      { t: 'screens', size: 'small', items: [
        { src: investarHome, alt: '인베스타: 공포탐욕지수와 상승 코인을 보여 주는 홈 화면' },
        { src: investarBitcoin, alt: '인베스타: 실시간 비트코인 분석 화면' },
        { src: sblLend, alt: 'SBL: 빌려줄 주식을 고르는 거래 가능 잔고 화면' },
        { src: fireantHome, alt: '불개미: 대차 급증과 공매도 상위 종목을 보여 주는 홈 화면' },
        { src: fireantChart, alt: '불개미: 공매도 잔고 비중 변화 그래프' },
      ], caption: '디렉셔널에서 만든 앱. 왼쪽부터 인베스타, SBL, 불개미.' },
      { t: 'details', summary: '회사에서 한 일 자세히 보기', groups: [
        {
          org: "디렉셔널", meta: "프론트엔드 개발자 · 2023.04 ~ 2025.04",
          lead: "약 2년 동안 Flutter 프로젝트 네 개를 진행했습니다. 개발뿐 아니라 내부 테스트, iOS와 Android 심사 결과에 맞춘 수정과 업데이트도 맡았습니다. Flutter 프로젝트가 끝난 뒤에는 계열사 퀀팃에 파견되어 웹 프론트엔드 개발을 도왔습니다.",
          items: [
            { name: "인베스타", meta: "암호화폐 정보 앱 · 2023.04 ~ 2024.11 · 기여 약 60%", desc: "입사 당시 이미 서비스 중이던 앱입니다. 새 화면 개발과 유지보수를 맡았습니다.", points: [
              "일일코인분석: 하루에 한 번 조회하는 화면입니다. 들어올 때 로딩 화면과 함께 데이터를 캐싱하고, 데이터 상태에 따라 다시 요청하거나 결과 화면으로 넘어가게 했습니다.",
              "놓치면 후회할 30분: 상승 가능성이 높은 코인 목록을 30분마다 갱신하는 화면입니다. 서버에서 받은 유효 시간을 타이머로 줄여 가다, 0초가 되면 만료 화면을 띄우고 새 데이터를 받아 오게 했습니다.",
              "홈 화면 캐러셀 배너: 홈을 그릴 때 배너와 연결된 화면의 데이터를 미리 캐싱하고, 데이터가 없는 화면의 배너는 그리지 않게 했습니다.",
              "고래: 주요 코인의 온체인 데이터 화면과 차트가 있는 상세 화면, 고래가 많이 산 코인의 검색 기능을 만들었습니다.",
              "관심코인: 관심 표시한 순서로만 보이던 목록에 정렬을 추가했습니다. 개수가 많지 않아 한 번에 캐싱한 뒤 앱 안에서 정렬하게 했습니다.",
              "커뮤니티: 글만 쓸 수 있던 게시판에 이미지 첨부를 추가했습니다.",
              "마이: 흩어져 있던 GraphQL 쿼리를 하나로 합쳐 데이터를 일관되게 관리하게 했고, 내 정보를 한눈에 보는 화면을 새로 만들었습니다.",
              "공통: 화면 크기에 맞는 적응형 UI, 글로벌 출시를 위한 한국어·영어 지원과 전체 UI 수정, 손으로 쓰던 JSON 직렬화와 공통 위젯의 자동화.",
            ] },
            { name: "SBL", meta: "주식 대차 중개 앱 · 2023.08 ~ 2023.12 · 기여 약 90%", desc: "이전 앱에서 써 보지 못한 라이브러리와 기술을 적용하려고 했습니다.", points: [
              "Riverpod, Retrofit, GoRouter를 쓰고 MVVM 패턴을 적용했습니다. 코드 생성을 지원하는 라이브러리는 적극적으로 활용했습니다.",
              "로그인 상태에 따라 화면을 돌려보내는 리다이렉션을 만들었습니다.",
              "Dio의 커스텀 인터셉터로 요청, 응답, 에러를 먼저 잡아 한곳에서 처리하게 했습니다.",
              "Freezed로 제네릭 모델을 정의해, 무한 스크롤 페이지네이션이 필요한 화면들을 일반화했습니다.",
              "Throttle과 Debounce로 불필요한 중복 요청을 막았습니다.",
            ] },
            { name: "인베스타 백오피스", meta: "커뮤니티 관리 도구(Flutter Web) · 2024.05 ~ 2024.08 · 기여 100%", desc: "SBL의 구조를 바탕으로, Flutter Web으로 동작하는 백오피스를 만들었습니다. iOS 심사 통과에 필요한 커뮤니티 게시글 관리 기능에 집중했습니다." },
            { name: "불개미", meta: "공매도 정보 앱 · 2024.06 ~ 2024.11 · 기여 100%", desc: "SBL을 바탕으로 만들었습니다. 기존 화면은 공매도 탭으로 옮기고, 새 기능을 가진 앱으로 전환했습니다.", points: [
              "Figma 사양에 맞춰 공통 위젯을 일반화했습니다. 리스트는 leading, content, trailing으로 나눴고, 누를 때 애니메이션을 주는 래핑 위젯과 라인 차트 위젯도 공통으로 만들었습니다.",
              "NestedScrollView로, 스크롤할 때 앱바와 하단 내비게이션 바가 숨겨지게 했습니다.",
              "ReorderableListView와 Dismissible을 결합해, 한 화면에서 밀어서 삭제하기와 길게 눌러 순서 바꾸기가 모두 되게 했습니다.",
              "앱을 켤 때 공매도 가능한 전체 종목을 로컬 DB에 저장해 쓰게 했습니다.",
              "앱을 다시 켜지 않고 라이트·다크 모드와 언어를 바꿀 수 있게 했습니다. 문구는 구글 스프레드시트로 한꺼번에 관리했습니다.",
              "종목 검색에서 검색어와 일치하는 글자가 강조되게 했습니다.",
              "데이터를 요청하는 위젯은 로딩, 에러, 빈 상태, 정상 상태를 명시적으로 정의하게 했습니다.",
              "Firebase 푸시 알림과 로컬 알림을 적용했습니다.",
              "Widgetbook을 적용해, 테스트 배포 전에 웹에서 먼저 확인할 수 있게 했습니다.",
              "말풍선 UI는 CustomClipper로 좌표를 직접 계산해 그렸습니다.",
              "API 요청·응답·에러 로깅, 이미지 애셋 코드 자동 생성, Android 뒤로 가기처럼 모든 화면에 필요한 동작을 한곳에서 처리하는 기본 레이아웃 위젯을 만들었습니다.",
            ] },
            { name: "머니터링", meta: "투자 정보 커뮤니티(웹) · 2024.12 ~ 2025.04 · 계열사 퀀팃 파견", desc: "Next.js로 만든 프로젝트라, TypeScript와 Next.js, Recoil, Relay를 익혀 가며 개발했습니다.", points: [
              "회원가입 뒤에 나오는 온보딩 화면의 개선 버전을 만들었습니다. 기존 API를 새 API로 바꾸고, 단계마다 따로 관리하던 상태를 Recoil로 합쳐 마지막 단계에서 한 번에 처리하게 했습니다.",
              "종목 상세의 매매동향 모달을 만들었습니다. 기관, 외국인, 개인의 상장 이후 모든 일별 거래량과 거래 대금을 보여 주며, Relay로 세로 무한 스크롤을 적용했습니다.",
              "밸류체인과 알림 관리자 화면을 베트남 외주 팀과 협업해 만들었고, 외주에 필요한 라이브러리를 고르는 일도 맡았습니다.",
            ] },
          ],
        },
        {
          org: "헥토파이낸셜", meta: "백엔드 개발자 · 2021.11 ~ 2022.08",
          lead: "지자체 세금을 가상계좌로 수납하는 서비스의 개발과 유지보수를 약 9개월 동안 맡았습니다. 약 70%의 지자체가 이 솔루션을 썼습니다. Java와 Spring, SQL로 작업했습니다.",
          points: [
            "솔루션 서버가 지자체 내부망에 있어, 보안 점검과 로그 정리, DB 인덱스 재생성, 노후 서버 교체를 위해 주기적으로 지자체 출장을 다녔습니다.",
            "지방세 납부가 몰리는 시기에는 지자체의 수납 처리를 지원했습니다.",
            "새 사업이던 세입세출외현금 수납 솔루션은 신규 서버 도입과 설치, 공무원 교육까지 진행했습니다.",
            "가상계좌 납부 서비스의 전화 문의를 응대했습니다.",
            "약 10년 동안의 히스토리를 정리해, 통합 업무 가이드를 Confluence 문서로 만들었습니다.",
          ],
        },
      ] },
    ],
  },
  {
    num: 4,
    title: "공백기와 산티아고 순례길",
    opener: 'pyrenees-clouds',
    blocks: [
      { t: 'p', text: "2025년 4월, 맡고 있던 프로젝트들이 모두 종료되면서 회사를 나왔습니다. 원래는 바로 다음 회사를 찾아 커리어를 이어 가려 했는데, 한창 고용 시장이 줄어들던 시기라 생각처럼 풀리지 않았어요. 그러던 중 오래 공들여 준비한 면접 하나가 아쉽게 끝났고, 그때 산티아고 순례길이 떠올랐습니다." },
      { t: 'p', text: "언제 처음 알았는지 기억나진 않네요. 다만 그런 게 있다는 걸 알았을 때부터 꼭 가 보고 싶었습니다. 저 자신을 소개할 때 항상 천주교 모태신앙이라는 말을 덧붙이는데, 그러면 적어도 어디가 됐든 순례길은 한 번 걸어 봐야 하지 않을까 내심 생각했거든요." },
      { t: 'p', text: "복학 이후 쉼 없이 달려온 시간을 돌아보고 싶기도 했고요." },
      { t: 'video', name: 'pyrenees-statue', ratio: '2 / 1', alt: '피레네 산맥의 바위 위에 선 성모상과 그 아래로 펼쳐진 구름바다', caption: '피레네 산맥, 구름바다 위의 성모상.' },
      { t: 'p', text: "그리고 기도하고 싶었습니다. 그 무렵 저를 포함해 힘든 시기를 보내는 사람들이 주변에 있었어요. 제가 해결해 줄 수 없는 문제들이었기 때문에, 의미 있는 곳에서 진심으로 그들을 위해 기도하면, 알게 모르게 도움이 되지 않을까 했죠." },
      { t: 'p', text: "그렇게 번갯불에 콩 볶듯 준비해 유럽행 비행기에 오른 저는, 7월 16일 프랑스 생장피에드포르부터 스페인 산티아고 데 콤포스텔라를 향해 걷기 시작했습니다." },
      { t: 'video', name: 'road-and-clouds', ratio: '12 / 5', alt: '구름이 떠 있는 하늘 아래 흙길을 따라 언덕을 내려가 작은 마을을 지나는 모습', caption: '언덕길에서 마을을 지나기까지. 빠르게 돌린 영상입니다.' },
      { t: 'line', text: "매일 28km씩, 총 800km를 걷는 긴 여정." },
      { t: 'duo', video: { name: 'sunflower-faces', ratio: '16 / 9', alt: '씨앗을 떼어 얼굴을 새겨 놓은 해바라기들이 서 있는 해바라기밭' }, photo: { src: P87, alt: '용서의 언덕에 서 있는 철제 순례자 조형물' }, caption: '누군가 얼굴을 새겨 놓은 해바라기, 그리고 용서의 언덕의 순례자 조형물.' },
      { t: 'p', text: "여러 국가에서 온 많은 사람들과 서로의 이야기를 나누고, 다 같이 하나의 목표를 향해 움직였습니다. 몸은 분명 힘들었지만, 말로 설명하기 힘든 충만감 덕에 무사히 한 달간의 여정을 마무리할 수 있었어요." },
      { t: 'trio', items: [ { src: G45, alt: '야외 나무 식탁에서 와인잔을 앞에 두고 길 위의 친구들과 함께' }, { src: G26, alt: '야외 식탁에서 길 위의 친구들과 함께' }, { src: G31, alt: '순례자 숙소의 긴 식탁에 여러 사람과 둘러앉은 저녁' } ], caption: '길에서 만난 사람들과 함께한 식탁.' },
      { t: 'p', text: "순례길이 아니었으면 만나지 못했을 그들의 각양각색인 삶의 형태를 보며 많은 것을 느꼈습니다. 대부분은 물질적인 성공보다 자신의 내면의 성장이나 자아의 실현을 더 중시하더라고요." },
      { t: 'p', text: "한 번 사는 인생, 해 보고 싶은 건 다 해 봐야지라고 했던 한 친구의 말이 참 와닿았습니다. 예전의 저였다면 동의하지 않았겠지만, 그사이 저도 세상을 보는 시각이 많이 달라져 있었습니다." },
      { t: 'pair', portrait: 'first', items: [ { src: KM100, alt: 'Km. 100,000이라고 새겨진 순례길 표지석. 위에는 순례자들이 올려 둔 돌이 쌓여 있다' }, { src: F23, alt: 'SAMOS 글자 조형물 앞에서' } ], caption: '산티아고까지 100km를 알리는 표지석, 그리고 사모스.' },
      { t: 'video', name: 'santiago-cathedral', ratio: '12 / 5', alt: '산티아고 데 콤포스텔라 대성당과 그 앞 광장', caption: '8월 14일, 산티아고 데 콤포스텔라 대성당.' },
      { t: 'trio', tall: 'last', items: [ { src: F28, alt: '대성당 광장에서' }, { src: G57B, alt: '대성당 광장에서 길 위의 친구 네 명과 함께 찍은 셀카. 한 명은 팔을 들어 보이고 있다' }, { src: F33, alt: '피스테라의 0km 표지석 옆에서' } ], caption: '대성당 앞에서, 광장에서 길 위의 친구들과 함께, 그리고 피스테라의 0km 표지석에서.' },
      { t: 'p', text: "그렇게 잔잔한 여운을 마음 한편에 간직한 채로, 8월 25일 한국으로 돌아왔습니다." },
    ],
  },
  {
    num: 5,
    title: "힘들었던 시간",
    opener: 'votive-candles',
    blocks: [
      { t: 'p', text: "순례길에서 돌아왔을 때만 해도 저는 새로운 것들에 대한 희망에 부풀어 있었습니다. 하지만 안 좋은 일은 겹쳐서 온다고 했던가요. 예상하지 못한 일들이 연달아 생기면서, 한동안 아무것도 손에 잡히지 않았습니다." },
      { t: 'p', text: "유럽에서 보고 겪은 것들도, 앞으로의 다짐도 그사이 신기루처럼 흐려졌어요. 그렇게 반년이 지난 뒤에야 마음을 추슬렀고, 다시 한번 나아가기 위해 일어설 수 있었습니다." },
    ],
  },
  {
    num: 6,
    title: "Flutter 개발자에서 진정한 풀스택으로",
    blocks: [
      { t: 'p', text: "막상 다시 구직 시장에 뛰어드니 상황은 예상보다 좋지 않았습니다. 구인 공고는 줄어 있었고, 공백기가 길어진 만큼 서류 통과도 쉽지 않았어요. 그사이 AI는 몰라보게 발전해 있었습니다. 개발자가 일하는 방식 자체가 바뀌고 있다는 게 눈에 보였죠." },
      { t: 'p', text: "그때 순례길에서 만났던 친구의 한마디가 떠올랐습니다. 그래, 이왕 이렇게 된 거 하고 싶은 거 다 해 보자. 예전엔 혼자서 할 수 없었던 일도, AI의 도움을 받으면 할 수 있겠다는 생각이 들었습니다." },
      { t: 'graph', from: '2026-07-01', caption: '10월에는 하루도 빠지지 않았습니다.' },
      { t: 'p', text: "제일 먼저 시작한 건 모바일 앱 개발이었습니다. 뭘 만들지는 큰 고민 없었어요. 이상하게 글로벌 데이팅 앱이 끌리더라고요. 외국에서 좋은 사람들을 많이 만나서일까요. 또 요즘같이 한국 문화가 알려지고 한국인에 대한 인식이 좋을 때, 많은 한국인들이 외국인들과 친구 혹은 그 이상의 관계가 되면 좋겠다고 생각했어요." },
      { t: 'p', text: "하지만 기존의 데이팅 앱은 외모만 보고 가벼운 만남이 주를 이뤘단 말이죠. 저는 그게 별로 마음에 들지 않았어요. 게다가 사람마다 가진 생각이 천차만별이다 보니, 거기서 일어나는 갈등도 있었습니다." },
      { t: 'p', text: "그래서 처음부터 비슷한 사고방식을 가진 사람들이 만날 수 있으면 어떨까라는 구상에 도달했고, 그걸 핵심 아이디어로 하는 앱을 개발하고 있습니다." },
      { t: 'h3', text: "우연" },
      { t: 'p', text: "우연은 가치관 기반 글로벌 데이팅 앱입니다. 가족관이나 소비 습관, 종교, 흡연, 음주 같은 질문에 답하면, 그 답변을 매칭 엔진으로 환산해 점수가 높은 순서대로 상대를 보여 줍니다. 또한 다른 앱들과 차별화되도록 텍스트가 메인인 콘셉트를 채택했고요." },
      { t: 'video', name: 'wooyeon-banner-ko', dark: 'wooyeon-banner-ko-dark', ratio: '2 / 1', alt: "우연 소개 영상. 왼쪽에는 앱 아이콘과 'Woo:yeon은 마음이 닮은 인연을 이어 드려요', '가치관 질문에 답하고 진정으로 어울리는 사람을 만나보세요.'라는 문구가 있고, 오른쪽에는 기울어진 폰 두 대가 있다. 한 대에서는 가치관이 잘 맞는 상대의 카드를 넘기며 좋아요와 패스를 누르고, 다른 한 대에서는 채팅을 열어 상대의 영어 메시지를 한국어로 번역한다", caption: '우연의 소개 영상. 폰 안의 화면은 실제 앱을 녹화한 것입니다.' },
      { t: 'p', text: "기획, 디자인, 앱과 서버까지 혼자서 진행하고 있으며, AI의 도움을 받고 있습니다." },
      { t: 'p', text: "Material Design 3 Expressive를 디자인 언어로 선정해 그걸 기반으로 디자인 시스템을 정의했고, 그 결과물을 Figma로 관리 중입니다. 프론트엔드는 Flutter, 백엔드는 Supabase를 사용하고 있어요." },
      { t: 'screens', items: [ { src: koDiscover, dark: koDiscoverDark, alt: '우연: 가치관이 잘 맞는 사람을 보여 주는 둘러보기 화면' }, { video: 'wooyeon-intent-ko', dark: 'wooyeon-intent-ko-dark', alt: '우연: 어떤 만남을 기대하는지 범위로 고르는 화면' }, { src: koChat, dark: koChatDark, alt: '우연: 채팅 화면' }, { src: koStart, dark: koStartDark, alt: '우연: 시작 화면' } ], caption: '둘러보기, 관계 의도 질문, 채팅, 시작 화면.' },
      { t: 'p', text: "그뿐만 아니라, AI와 함께 만들수록 검증은 더 꼼꼼해야 한다고 생각해서, PR당 코드 500줄을 한도로 설정하고 매 PR마다 QA, 리뷰, 테스트를 거치고 있습니다. 그만큼 개발 속도는 조금 더딘 편이지만, 완성도만큼은 양보하고 싶지 않기에 내린 결정입니다." },
      { t: 'p', text: "다국어를 지원하며 현재 한국어와 영어를 적용했습니다. 추후 다양한 언어를 추가할 예정입니다." },
      { t: 'p', text: "우연 외에 오픈 소스 프로젝트도 진행하고 있습니다. 어렸을 적 일본 여행 중 서점에 들렀는데, 생전 처음 보는 만화책들이 있었습니다. 한국에 정식 발매가 되지 않은 작품들이었죠. 그림만 봐도 재밌었는데, 번역이 없는 게 아쉬웠습니다." },
      { t: 'p', text: "그때 처음으로 우리가 보는 공식 번역본은 실제 출판작의 극히 일부라는 걸 알았습니다. 이건 한국도 마찬가지겠죠. 그래서 잘 알려지지 않은 작품들도 볼 수 있으면 좋겠다는 생각을 했어요." },
      { t: 'p', text: "게다가 작가의 입장에서도 아쉬운 일이죠. 번역은 정식 수입 작품에만 적용되다 보니, 잠재적인 해외 독자를 놓치는 셈이기도 하니까요. 요즘같이 해외 서적을 쉽게 구매할 수 있는 시기에, 자신의 작품을 직접 번역해 외국에도 선보일 수 있다면 그들에게도 좋은 기회가 될 거라고 생각했습니다." },
      { t: 'p', text: "그렇게 탄생한 게 바로 이 프로젝트입니다." },
      { t: 'h3', text: "Kotonoha" },
      { t: 'p', text: "작가와 독자 모두 상생할 수 있는 것을 목표로 개발 중인 만화·웹툰 번역 데스크톱 앱입니다." },
      { t: 'art', src: kotonohaPreview, dark: kotonohaPreviewDark, anim: { light: 'kotonoha-ko-light', dark: 'kotonoha-ko-dark' }, alt: "Kotonoha 소개 이미지. 앱 아이콘과 이름 아래에 '만화·웹툰을 직접 번역하는 앱', '자신의 작품을 해외에 선보이길 원할 때, 또는 구매한 원서를 읽고 싶을 때 써 보세요.'라는 문구가 있고, 오른쪽에는 일본어 만화 한 쪽과 그 번역본이 나란히 놓여 있다. 번역본의 말풍선이 하나씩 한국어로 바뀌고, 마스코트가 '정발 안 된 만화도 이제 읽을 수 있어!'라고 말한다", caption: 'Kotonoha의 소개 이미지. 예시로 쓴 만화: ブラックジャックによろしく 佐藤秀峰' },
      { t: 'p', text: "기존의 기계 번역은 화자를 고려하지 않지만, 코토노하는 AI가 페이지를 함께 보고 대사의 발화자를 판단해 번역합니다. 쓰고 있는 Claude, GPT 구독이나 API 키를 연결하기만 하면 되고요." },
      { t: 'p', text: "한 번 번역한 작품은 인물의 호칭과 용어를 설정집으로 저장해서, 다음 권을 번역할 때도 말투가 어긋나지 않도록 설계했습니다. 추후에는 Grok, Gemini 등 다른 AI도 추가할 계획이에요." },
      { t: 'video', frame: 'window', name: 'kotonoha-app-ko', dark: 'kotonoha-app-ko-dark', ratio: '319 / 204', alt: "Kotonoha 앱을 녹화한 영상. 가져오기 창에서 일본어 만화 한 쪽을 한국어로 번역하도록 시작하면, 작업 줄에 '글자 찾는 중', '작품 분석 중', '번역 중'이 차례로 나타난다. 이어지는 결과 화면에는 원문과 번역본이 나란히 놓이고, 오른쪽에는 검토가 필요한 곳과, 대사마다 누가 누구에게 하는 말인지와 번역문, 원문이 적혀 있다", caption: 'Kotonoha로 만화 한 쪽을 번역하는 모습. 실제 앱을 녹화한 것으로, 기다리는 구간은 줄였습니다. 예시로 쓴 만화: ブラックジャックによろしく 佐藤秀峰' },
      { t: 'p', text: "기술 스택은 다음과 같습니다." },
      { t: 'p', text: "프론트엔드는 React와 TypeScript로 구현한 뒤, pywebview로 화면에 띄워요. 엔진은 Python 기반이고, FastAPI로 화면과 HTTP 통신하도록 설계했습니다." },
      { t: 'p', text: "만화의 대사를 처리하는 작업은 ONNX Runtime 위에 올라간 로컬 모델이 담당하고, 번역만 외부 AI에게 맡겨요. 실행 파일로 묶는 작업은 PyInstaller로 진행하며, Windows, macOS 그리고 Linux까지 배포하고 있습니다." },
      { t: 'p', text: '아래는 GitHub 페이지입니다.' },
      { t: 'link', href: 'https://github.com/HwangSooHyeon/kotonoha', label: 'github.com/HwangSooHyeon/kotonoha' },
    ],
  },
  {
    num: 7,
    title: "비로소 시작된 창작자의 길",
    blocks: [
      { t: 'p', text: "2026년 8월, 앱 개발은 순조롭게 진행되고 있었습니다. 그런데 무언가 아쉬웠어요. AI를 반만 쓰고 있다는 느낌이었거든요." },
      { t: 'p', text: "그 무렵 AI를 이용해 창작 활동을 하는 사람들을 봤습니다. 무작정 시키기만 하는 게 아니라, 정말 제대로 활용한 작품들이었죠. 어지간해선 구분이 안 될 정도였습니다." },
      { t: 'p', text: "그런데 가만히 보니, 아무리 좋은 모델을 쓰더라도 사람이 직접 만지지 않으면 AI 특유의 어색함이 남더라고요. 모방은 능숙하게 하지만, 사람처럼 새로운 걸 만들어 낼 줄은 모르는 것 같다고 해야 할까요?" },
      { t: 'p', text: "그걸 보고 알았죠. 아, 이거구나. AI에게 모든 걸 맡기는 게 아니라, 제 학습 도구이자 부족함을 보완하는 어시스턴트로 채용하면, 여태 하고 싶었던 것들을 원 없이 시도해 볼 수 있겠다는 확신이 들었어요. 그 첫 번째로 고른 게 바로 벼르고 벼르던 소설 쓰기였습니다." },
      { t: 'p', text: "글을 쓸 때 제 약점은 명확했습니다. 앞서 서술한 것처럼, 작은 에피소드를 구상하는 게 힘들었어요. 그래서 AI를 선생님처럼 이용해, 어떻게 하면 작은 에피소드를 짤 수 있는지 배웠습니다." },
      { t: 'p', text: "메인 플롯을 1부, 2부 식으로 세분화한 뒤, 그 안에 새로운 기승전결을 넣는 거죠. 각 지점마다 등장할 인물을 정하고, 어떤 이야기와 단서를 독자에게 제공할지 정합니다. 그렇게 작은 에피소드가 잡히더라고요." },
      { t: 'p', text: "그 후론 순조로웠습니다. 그 에피소드들을 제일 작은 단위인 '화'로 나누고 각 화에 비트를 설정하니, 이전과 다르게 글이 막힘없이 써졌습니다. 물론 상황 묘사를 어떻게 할지는 고민했지만, 스토리 전개가 막히진 않더라고요." },
      { t: 'p', text: "하지만 본문을 쓰는 건 절대 맡기지 않았습니다. 한번 테스트 삼아 해 봤는데, AI한테 미안한 말이지만 진짜 못 쓰더라고요…. 코딩은 그렇게 잘하는 녀석이 어떻게 이렇게까지 글을 못 쓰나 싶을 만큼." },
      { t: 'p', text: "어떻게 살려 볼 수 있을까 여러 번 수정해 봤지만, 흐름 자체가 AI 느낌이 나서 도저히 사용할 수 없었어요. 무조건 몰매 맞을 수준이었거든요. 역시나 창작 활동 자체는 인간이 하는 게 맞았던 겁니다." },
      { t: 'p', text: "아무튼, 그 덕에 여태 구상해 온 세계관을 드디어 풀어낼 수 있었습니다." },
      { t: 'pitch', text: "문명이 끝난 먼 미래를 배경으로 한 SF 오락 소설입니다. 가볍게 읽을 수 있는 글이지만, 생각해 볼 만한 깊은 이야기를 담으려고 노력하고 있습니다." },
      { t: 'p', text: "그 결과물을 웹소설 플랫폼에 투고했고, 매일 다음 화를 기다리는 독자들도 생겼어요. 상상도 못 했던 유료 전환에 이어, 최근에는 SF 태그 24시간 순위 8위도 찍어 봤네요. 다음 목표는 독점 연재고요, 꾸준히 나아가는 중입니다." },
    ],
  },
  {
    num: 8,
    title: "지금",
    blocks: [
      { t: 'video', name: 'fatima-night', ratio: '16 / 9', alt: '밤의 파티마 대성당 앞에서 카메라를 바라보는 모습', caption: '2025년 8월, 포르투갈 파티마에서.' },
      { t: 'p', text: "그렇게 저는 개발자이자 소설가라는 두 가지의 길을 동시에 걷게 되었습니다." },
      { t: 'p', text: "앞으로는 분야를 더 넓혀 보고 싶어요." },
      { t: 'p', text: "게임도 만들고 싶고, 작곡, 만화, 그리고 애니메이션까지." },
      { t: 'p', text: "그것을 위해 매일 빠르진 않아도 쉼 없이 나아가고 있습니다." },
      { t: 'p', text: "28km씩 걸어 결국 800km를 완주해 냈던 그때처럼요." },
      { t: 'p', text: "제 부족한 이야기를 읽어 주셔서 감사합니다." },
      { t: 'p', text: "기회가 된다면 더 깊은 이야기를 나눠 볼 수 있으면 좋겠습니다." },
      { t: 'p', text: "그럼 좋은 하루 되세요!" },
    ],
  },
];

export const closing = {
  links: [
    { label: '이메일', href: 'mailto:mikaelh1651@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/soohyeon-hwang-a06191265' },
    { label: 'GitHub', href: 'https://github.com/HwangSooHyeon' },
    // A path that starts with '/' is a file in public/. Regenerate this PDF after the folded work list changes.
    { label: '이력서 PDF 받기', href: '/hwangsoohyeon-resume-ko.pdf' },
  ],
  summaryTitle: '경력 요약',
  career: [
    { period: '2026.09 ~ 현재', role: '웹소설 작가', detail: 'SF 장편 연재' },
    { period: '2026.07 ~ 현재', role: '개인 앱 개발', detail: '우연, Kotonoha' },
    { period: '2023.04 ~ 2025.04', role: '디렉셔널', detail: '프론트엔드 개발자' },
    { period: '2021.11 ~ 2022.08', role: '헥토파이낸셜', detail: '백엔드 개발자' },
  ],
  facts: [
    { label: '학력', value: '고려대학교 제어계측공학 학사 (2013 ~ 2020). 학점 3.5/4.5, 전공 3.81/4.5' },
    { label: '병역', value: '공군 병장 만기 전역 (2014 ~ 2016)' },
    { label: '기술', value: 'Dart, Flutter, Riverpod, GoRouter, Supabase, TypeScript, Next.js, Kotlin, Java, Python' },
    { label: '언어', value: '한국어(원어민), 영어(상급)' },
    { label: '수상', value: '제2회 공군 아이디어 미술 공모전 최우수상 (2016)' },
  ],
};

export const ui = {
  lang: 'ko',
  locale: 'ko-KR',
  ogLocale: 'ko_KR',
  name: '황수현',
  footer: '© 2026 황수현',
  navLabel: '페이지 안에서 이동',
  navStory: '이야기',
  navResume: '경력',
  title: '황수현 | 개발자이자 소설가',
  description: '개발자이자 소설가의 길을 걷고 있는 황수현의 이야기와 경력.',
  // The link to the other language, written in that language.
  other: { path: 'en/', lang: 'en', label: 'English', short: 'EN' },
  themeToDark: '어두운 화면으로 바꾸기',
  themeToLight: '밝은 화면으로 바꾸기',
  graphLess: '적음',
  graphMore: '많음',
  graphLabel: (total: number, from?: string) =>
    `${from ? `${from.slice(0, 4)}년 ${Number(from.slice(5, 7))}월부터` : '최근 1년'} GitHub 기여 ${total.toLocaleString('ko-KR')}회`,
  graphTable: '월별 숫자로 보기',
  graphDay: (date: string, count: number) => `${date.replaceAll('-', '.')} 기여 ${count}회`,
  months: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
};
