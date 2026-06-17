export const SNS_TABS = [
  { id: 'all', label: '전체 피드' },
  { id: 'tech', label: '개발&트렌드' },
  { id: 'lecture', label: '강의&교육' },
  { id: 'lifestyle', label: '일상&여행' }
];

export const INITIAL_FEEDS = [
  {
    id: 1,
    category: "lecture",
    author: { username: "it_instructor", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150", bio: "웹/앱 개발 직업훈련기관 강사 👨‍🏫" },
    content: "오늘 리액트 useState 강의 진행. 비전공자 훈련생분들이 처음에는 뇌정지 오셨다가, 데이터 바인딩 직접 해보시더니 눈빛이 살아나시네요. 이 맛에 강의합니다. 🔥 #국비지원 #IT강사 #리액트",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
    createdAt: "2시간 전", likes: 42,
    comments: [{ id: 101, username: "student_a", text: "강사님 오늘 탭 메뉴 필터링 예제 덕분에 완전히 이해됐습니다!" }]
  },
  {
    id: 2,
    category: "tech",
    author: { username: "vibe_coder", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150", bio: "Prompt Base Developer" },
    content: "요즘 특강 준비 중인 'Vibe Coding(바이브 코딩)' 커리큘럼 짜는 중. v0랑 Lovable 활용해서 소상공인분들이나 비전공자분들이 3주 만에 직접 MVP 앱 뽑아내게 만드는 게 목표인데, 생성형 AI 발전 속도가 무시무시하네요. 🚀",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
    createdAt: "4시간 전", likes: 88,
    comments: []
  },
  {
    id: 3,
    category: "lecture",
    author: { username: "it_instructor", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150", bio: "웹/앱 개발 직업훈련기관 강사 👨‍🏫" },
    content: "낮에는 풀타임 강의하고 밤에는 컴퓨터공학 석사 야간 대학원 수업 들으려니 솔직히 체력적으로 빡세네요. 😅 그래도 논문 주제로 'AI 학습 데이터를 활용한 훈련생 학업 성취도 예측' 잡았는데 데이터 정제하다 보니 나름 유의미한 결과가 보입니다.",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800",
    createdAt: "1일 전", likes: 55,
    comments: [{ id: 103, username: "grad_student_b", text: "일과 학업 병행이라니 진짜 리스펙트합니다..." }]
  },
  {
    id: 4,
    category: "tech",
    author: { username: "sys_admin", avatar: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150", bio: "인프라 구축이 제일 쉬웠어요" },
    content: "새로 세팅한 Rocky Linux 서버에 Docker 컴포즈로 Node.js랑 MySQL 환경 올리다가 SSH 권한 에러 터져서 삽질했네요. 알고 보니 아주 사소한 퍼미션 문제... 배포 환경 잡을 땐 늘 겸손해야 합니다. 🖥️",
    image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=800",
    createdAt: "1일 전", likes: 23,
    comments: []
  },
  {
    id: 5,
    category: "tech",
    author: { username: "flutter_master", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", bio: "Flutter & Dart Specialist" },
    content: "리액트나 Next.js 하던 친구들한테 Flutter 가르쳐주면 확실히 선행학습 효과 때문인지 흡수가 빠르네요. 컴포넌트 구조나 상태 관리 흐름이 대칭되는 게 많아서 그런 듯! #앱개발 #크로스플랫폼",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
    createdAt: "2일 전", likes: 64,
    comments: []
  },
  {
    id: 6,
    category: "lecture",
    author: { username: "it_instructor", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150", bio: "웹/앱 개발 직업훈련기관 강사 👨‍🏫" },
    content: "NCS(국비지원 직무능력표준) 능력단위 평가 체크리스트 작성 완료. 서류 작업이 매번 번거롭긴 하지만 우리 훈련생들 수료증에 찍힐 역량 지표라 꼼꼼하게 검토했습니다. 다들 무사히 합격 점수 통과하길! 📝",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
    createdAt: "2일 전", likes: 18,
    comments: []
  },
  {
    id: 7,
    category: "lifestyle",
    author: { username: "osaka_tourist", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150", bio: "겨울 여행 중독자 ⛄" },
    content: "겨울 홋카이도만 가다가 이번엔 겨울 오사카 성에 다녀왔습니다. 눈 덮인 성곽 분위기가 예술이네요. 도톤보리 넘어가서 시장 스시랑 크랩 요리로 해산물 폭풍 흡입하고 왔습니다. 겨울 일본 여행은 진짜 해산물이 진리! 🦀🍣",
    image: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=800",
    createdAt: "3일 전", likes: 210,
    comments: [{ id: 105, username: "it_instructor", text: "와... 저도 이번 겨울 휴가 오사카 해산물 투어로 계획 중인데 대리만족하고 갑니다!" }]
  },
  {
    id: 8,
    category: "tech",
    author: { username: "legacy_dev", avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150", bio: "PHP & Laravel 고수" },
    content: "사람들이 PHP 구닥다리라고 놀려도, 여전히 전 세계 수많은 웹 서비스의 백엔드와 MySQL 데이터베이스는 굳건하게 돌아가고 있습니다. 라라벨 프레임워크 한 번 써보면 생산성 때문에 다른 거 못 써요 진짜.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
    createdAt: "3일 전", likes: 132,
    comments: []
  },
  {
    id: 9,
    category: "lecture",
    author: { username: "vibe_school", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150", bio: "AI 활용 교육 혁신 전문가" },
    content: "전통적인 코딩 교육 방식과 generative AI를 접목한 '바이브 코딩' 특강 안내 포스터가 나왔습니다. 직접 코드를 타이핑하기보다 AI 툴에게 정확한 요구사항을 '프롬프팅'하는 능력이 핵심 경쟁력이 되는 시대가 오고 있네요. #v0 #lovable",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800",
    createdAt: "4일 전", likes: 95,
    comments: []
  },
  {
    id: 10,
    category: "lecture",
    author: { username: "it_instructor", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150", bio: "웹/앱 개발 직업훈련기관 강사 👨‍🏫" },
    content: "대학원 1년짜리 최종 장기 프로젝트로 '직업훈련 참여자 이탈률 방지 및 학습 성취도 예측 시스템' 개발을 시작했습니다. 훈련원 출석률, 연령대, 이전 전공 데이터셋을 머신러닝 모형에 밀어 넣는 중인데 현업 경험이 섞이니 진짜 쓸만한 모델이 나올 것 같아 설렙니다.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800",
    createdAt: "5일 전", likes: 47,
    comments: []
  },
  {
    id: 11,
    category: "tech",
    author: { username: "dockers", avatar: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800", bio: "컨테이너 마스터" },
    content: "Rocky Linux 환경 위에 Docker-compose 구성해서 Next.js 프론트엔드와 PHP 백엔드 컨테이너 띄우는 가이드 배포합니다. 한 번 짜두면 인스턴스 옮길 때마다 명령어 한 줄로 배포 끝나서 세상 편합니다. 강추!",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=800",
    createdAt: "6일 전", likes: 114,
    comments: []
  },
  {
    id: 12,
    category: "lecture",
    author: { username: "student_b", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150", bio: "코딩 3달 차 응애 개발자" },
    content: "강사님이 내주신 리액트 개인 프로젝트 미션 수행 중... useState로 쇼핑몰 카트 장바구니 상태 구현하는 중인데, 추가 삭제 누를 때마다 배열 꼬여서 계속 에러 나네요 ㅠㅠ 살려주세요 강사님!! @it_instructor",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
    createdAt: "1주일 전", likes: 15,
    comments: [{ id: 108, username: "it_instructor", text: "배열 바꿀 때 직접 push하지 말고 spread 연산자 쓰셔야 합니다! 낼 봐줄게요!" }]
  },
  {
    id: 13,
    category: "tech",
    author: { username: "v0_holic", avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150", bio: "v0로 1일 1앱 만드는 중" },
    content: "전형적인 리액트 보일러플레이트 구조 짜느라 시간 보낼 필요가 없는 시대네요. v0에 프롬프트 몇 줄 툭 던지면 테일윈드 컴포넌트까지 다 발라진 UI 코드를 그대로 리턴해주니 프론트엔드 개발 패러다임이 진짜 달라졌습니다. 이게 바이브 코딩이지.",
    image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=800",
    createdAt: "1주일 전", likes: 190,
    comments: []
  },
  {
    id: 14,
    category: "lecture",
    author: { username: "academy_manager", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150", bio: "스마트 직업훈련 학원 매니저" },
    content: "이번에 신설되는 'AI 기반 앱/웹 개발 주간 과정' 모집 경쟁률이 역대급이네요. 요즘 개발 시장 트렌드가 프롬프팅 툴을 능숙하게 쓰는 방향으로 가다 보니 확실히 소상공인분들이나 창업 대기자분들 지원율이 엄청 올라갔습니다.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
    createdAt: "1주일 전", likes: 52,
    comments: []
  },
  {
    id: 15,
    category: "tech",
    author: { username: "php_lovers", avatar: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800", bio: "MySQL DB 튜닝 전문가" },
    content: "전통적인 PHP + MySQL 환경에서 대용량 인덱싱 처리 튜닝 작업 끝. 요새 웹 프레임워크가 화려해져도 결국 DB 아키텍처 제대로 안 잡혀 있으면 API 응답 속도 무너지는 건 순식간입니다. 백엔드 기초의 중요성!",
    image: "https://images.unsplash.com/photo-1541462608141-ad4979e408c9?w=800",
    createdAt: "2주일 전", likes: 74,
    comments: []
  },
  {
    id: 16,
    category: "lecture",
    author: { username: "grad_student_c", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150", bio: "야간 컴공과 생존자" },
    content: "오늘 대학원 야간 세미나 발표 끝내고 나오니 밤 10시가 훌쩍 넘었네요. 내일 아침에 또 다들 본업 출근하셔야 할 텐데 교수님도 원우들도 열정이 진짜 대단하십니다... 이번 학기도 무사히 패스하길.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
    createdAt: "2주일 전", likes: 39,
    comments: []
  },
  {
    id: 17,
    category: "tech",
    author: { username: "lovable_user", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150", bio: "Lovable 서비스 찬양자" },
    content: "Lovable 툴로 리액트 + Next.js 풀스택 프로토타입 뽑아봤는데 진짜 미쳤네요... 에러 해결도 AI 채팅창 안에서 스스로 디버깅 스크립트 돌려서 패치해 버립니다. 전통 개발자들 밥그릇 걱정할 게 아니라 이걸 도구로 삼아 진두지휘하는 법을 배워야 합니다.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800",
    createdAt: "3주일 전", likes: 220,
    comments: []
  },
  {
    id: 18,
    category: "lecture",
    author: { username: "student_c", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150", bio: "비전공자 웹개발 정복기" },
    content: "강사님이 알려주신 대로 React 컴포넌트 기능 구현하고 Rocky Linux 클라우드 서버 인스턴스에 수동으로 파일 업로드해서 배포 성공했습니다!! 브라우저에 내가 만든 사이트가 도메인 치고 들어가지는 게 너무 신기해요 🎉🎉",
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800",
    createdAt: "3주일 전", likes: 89,
    comments: []
  },
  {
    id: 19,
    category: "lifestyle",
    author: { username: "osaka_sushi", avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150", bio: "일본 맛집 아카이브" },
    content: "오사카 난바역 근처 숨겨진 현지인 해산물 선술집 공유. 쿠로몬 시장 가격이 부담스럽다면 여기로 가세요. 방어회(부리) 퀄리티가 장난 아니고, 도미 머리 조림은 무조건 시켜야 합니다. 겨울 시즌 한정 나베 요리도 일품입니다.",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
    createdAt: "1달 전", likes: 310,
    comments: []
  },
  {
    id: 20,
    category: "lecture",
    author: { username: "it_instructor", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150", bio: "웹/앱 개발 직업훈련기관 강사 👨‍🏫" },
    content: "이번에 훈련원 수료한 제자가 네이버 웹툰 프론트엔드 주니어 개발자로 최종 합격했다는 전화를 줬네요. 처음 학원 왔을 때 태그 하나도 헷갈려 하던 비전공자 친구였는데, 6개월간 매일 밤새우며 독하게 하더니 결국 해냅니다. 강사로서 가장 전율이 돋는 순간입니다. 👍",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
    createdAt: "1달 전", likes: 520,
    comments: [{ id: 111, username: "student_a", text: "와 진짜 대박이네요... 저도 자극받아서 오늘 리액트 진도 마스터하고 자겠습니다!" }]
  }
];