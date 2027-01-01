import type { Lang } from '../i18n/ui';

type L = Record<Lang, string>;

export const profile = {
  name: 'Tokhirbek Aminjonov',
  shortName: 'Tokhirbek A.',
  nickname: 'James',
  email: 'aminjonovtoxirbek@gmail.com',
  location: { en: 'Seoul, South Korea', ko: '대한민국 서울' } as L,
  links: {
    linkedin: 'https://www.linkedin.com/in/aminjonov-tokhirbek/',
    youtube: 'https://www.youtube.com/@jeyms_bond97',
  },
  /** FormSubmit AJAX endpoint: messages arrive in the inbox above. */
  formEndpoint: 'https://formsubmit.co/ajax/aminjonovtoxirbek@gmail.com',
  /** Web3Forms access key (free, from web3forms.com). When set, the contact form sends through Web3Forms instead of FormSubmit. */
  web3formsKey: '0aea508a-c23c-43ba-ac75-24934f76e5b1',
};

export const stats = [
  { value: 4, suffix: '+', key: 'stats.software' },
  { value: 15, suffix: '', key: 'stats.robots' },
  { value: 2, suffix: '', key: 'stats.acceptance' },
  { value: 99.7, suffix: '%', key: 'stats.korean' },
] as const;

/** About section: three short tables under the work areas. */
export const aboutFacts: { title: L; rows: { k: L; v: L }[] }[] = [
  {
    title: { en: 'Work status', ko: '체류·거주' },
    rows: [
      { k: { en: 'Visa', ko: '비자' }, v: { en: 'E-7', ko: 'E-7' } },
      { k: { en: 'Type', ko: '유형' }, v: { en: 'Professional', ko: '전문인력' } },
      { k: { en: 'Based in', ko: '거주지' }, v: { en: 'Seoul', ko: '서울' } },
    ],
  },
  {
    title: { en: 'Languages', ko: '언어' },
    rows: [
      { k: { en: 'Korean', ko: '한국어' }, v: { en: 'TOPIK 4', ko: 'TOPIK 4급' } },
      { k: { en: 'English', ko: '영어' }, v: { en: 'Fluent', ko: '유창' } },
      { k: { en: 'Uzbek', ko: '우즈베크어' }, v: { en: 'Native', ko: '모국어' } },
    ],
  },
  {
    title: { en: 'Work mode', ko: '근무 형태' },
    rows: [
      { k: { en: 'On-site', ko: '현장 근무' }, v: { en: 'Available', ko: '가능' } },
      { k: { en: 'Remote', ko: '원격 근무' }, v: { en: 'Available', ko: '가능' } },
      { k: { en: 'Business travel', ko: '출장' }, v: { en: 'Available', ko: '가능' } },
    ],
  },
];

export interface Job {
  title: L;
  company: L;
  /** One line on what the company does, shown under the company name. */
  about?: L;
  place: L;
  period: L;
  current?: boolean;
  note?: L;
  points: Record<Lang, string[]>;
  tags: string[];
}

export const experience: Job[] = [
  {
    title: { en: 'Robotics Engineer (Physical AI)', ko: '로봇 엔지니어 (Physical AI)' },
    company: { en: 'Cutshion', ko: '쿳션(Cutshion)' },
    about: {
      en: 'Robot application company: AI vision, collaborative robots and AMRs for smart factories and service',
      ko: 'AI 비전, 협동로봇, AMR 기반 스마트 팩토리·서비스 로봇 애플리케이션 전문 기업',
    },
    place: { en: 'Seoul · Advanced Development Team', ko: '서울 · 선행개발실' },
    period: { en: 'May 2026 – Present', ko: '2026.05 – 현재' },
    current: true,
    points: {
      en: [
        'JAKA Lumi service robot: built the whole application software alone on NVIDIA Jetson AGX Thor. Voice requests in Korean and English run on the robot with whisper.cpp speech recognition, a local LLM (Ollama) and TTS. YOLO with TensorRT on RGB-D cameras finds people and objects in 3D. My own hand-eye calibration (3.3 mm) drives pick-and-place with the 6-axis arm.',
        'Lumi control apps: a web dashboard with live cameras, map and click-to-drive, plus a React Native app for Android and iOS phones and tablets to control the robot. Both run on a FastAPI REST API.',
        'Robot learning: trained a rose handover policy for Lumi with PPO in NVIDIA Isaac Lab on 512 parallel robots. In simulation the teacher reaches 94.1% and the camera-only student 88.3%. A colour-sorting policy built the same way reaches 97.4% and 92.1%.',
        'Sim-to-real tools: teacher-student distillation, domain randomization, a MuJoCo digital twin for cross-checks, ONNX export and a safety layer that checks arm moves before they start.',
        'Rose handover on the real Lumi: finds the rose by camera, grasps a 4 mm stalk, offers it to the nearest person and lets go on "thank you". 41 of 50 trials succeeded (82%), about 6 points below simulation.',
        'Navigation: mapping, lidar localization and patrol routes with ROS 2 on Lumi.',
        'Taesung factory automation: replaced unreliable part sensors on a packing line with 3 cameras and a trained full/empty classifier (99.7% accuracy). A FastAPI line server drives 2 JAKA cobots and an LS PLC over Modbus TCP. Delivered and passed customer acceptance.',
        'Prinpia factory automation: a book palletizing cell where one generic JAKA program stacks books of many sizes, resumes at the exact layer after any stop and switches stackers automatically. Python operator app and Modbus I/O. Delivered and passed customer acceptance.',
        'AI Drawing Robot: turns a visitor\'s photo into AI line art (Gemini), converts it into an optimized pen path (OpenCV, scikit-image) and draws it live with a JAKA cobot over TCP. Backend, kiosk app and QR web app for visitors.',
        'LLM block-code tool: operators describe a task in plain language and an LLM writes or edits the JAKA block-code program. A safety check validates it before it reaches the robot controller.',
        'On-site integration: installing, connecting and teaching robots, grippers, RGB-D cameras and sensors at customer sites.',
        'Embedded sensor node: an STM32 ultrasonic sensor node that reports over Modbus RTU and RS485.',
      ],
      ko: [
        'JAKA Lumi 서비스 로봇: NVIDIA Jetson AGX Thor 기반 애플리케이션 소프트웨어 전체 단독 개발. whisper.cpp 음성 인식, 로컬 LLM(Ollama), TTS로 한국어·영어 음성 요청을 로봇 안에서 처리. RGB-D 카메라와 YOLO·TensorRT로 사람·물체 3D 검출. 직접 구현한 핸드아이 캘리브레이션(3.3mm)으로 6축 로봇팔 픽앤플레이스.',
        'Lumi 제어 앱: 실시간 카메라, 지도, 클릭 주행을 지원하는 웹 대시보드와 로봇 제어용 Android·iOS 휴대폰·태블릿 React Native 앱. 두 앱 모두 FastAPI REST API 기반.',
        '로봇 학습: NVIDIA Isaac Lab에서 로봇 512대를 병렬로 실행해 PPO로 Lumi 장미 전달 정책 학습. 시뮬레이션 성공률은 교사 정책 94.1%, 카메라 전용 학생 정책 88.3%. 같은 방식의 색상 분류 정책은 97.4%, 92.1%.',
        'Sim-to-real 도구: 교사-학생 증류, 도메인 랜덤화, 교차 검증용 MuJoCo 디지털 트윈, ONNX 변환, 팔 동작을 시작 전에 검사하는 안전 계층.',
        '실제 Lumi의 장미 전달: 카메라로 장미를 찾아 4mm 줄기를 집고 가장 가까운 사람에게 내밀며, 감사 인사를 들으면 놓는 기능. 50회 중 41회 성공(82%), 시뮬레이션과의 격차 약 6%p.',
        '내비게이션: ROS 2 기반 Lumi 지도 작성, 라이다 위치 추정, 순찰 경로.',
        'Taesung 공장 자동화: 포장 라인의 불안정한 부품 감지 센서를 카메라 3대와 직접 학습시킨 적재 판별 분류기(정확도 99.7%)로 대체. FastAPI 라인 서버로 JAKA 협동로봇 2대와 LS PLC(Modbus TCP) 제어. 납품 및 고객사 검수 통과.',
        'Prinpia 공장 자동화: 다양한 크기의 도서를 범용 JAKA 프로그램 하나로 적재하고 정지 후 정확한 층에서 재개하며 스태커를 자동 전환하는 팔레타이징 셀. Python 운영 앱, Modbus I/O 연동. 납품 및 고객사 검수 통과.',
        'AI 드로잉 로봇: 방문객 사진을 AI 라인 아트(Gemini)로 변환하고 최적화된 펜 경로(OpenCV, scikit-image)로 만들어 JAKA 협동로봇이 TCP로 실시간 드로잉. 백엔드, 키오스크 앱, 방문객용 QR 웹앱 개발.',
        'LLM 블록코드 도구: 운영자가 자연어로 작업을 설명하면 LLM이 JAKA 블록코드 프로그램을 생성·수정. 로봇 컨트롤러 전송 전 안전 검사로 검증.',
        '현장 통합: 고객사 현장에서 로봇, 그리퍼, RGB-D 카메라, 센서 설치·연결·티칭.',
        '임베디드 센서 노드: Modbus RTU·RS485로 통신하는 STM32 초음파 센서 노드 개발.',
      ],
    },
    tags: [
      'ROS 2', 'Python', 'C++', 'JAKA SDK', 'NVIDIA Isaac Lab', 'MuJoCo', 'Reinforcement learning', 'PPO', 'Teacher-student distillation', 'Sim-to-real', 'YOLO', 'TensorRT',
      'OpenCV', 'Jetson AGX Thor', 'Ollama', 'whisper.cpp', 'FastAPI', 'React Native', 'LS PLC', 'Modbus TCP/RTU', 'STM32',
    ],
  },
  {
    title: { en: 'Software Developer (Full-Stack & Mobile)', ko: '소프트웨어 개발자 (풀스택 & 모바일)' },
    company: { en: 'KEICO', ko: 'KEICO(케이코플러스)' },
    about: {
      en: 'IoT-based energy management (EMS) and demand response platform company',
      ko: 'IoT 기반 에너지관리시스템(EMS)·수요관리(DR) 플랫폼 기업',
    },
    place: { en: 'Seoul · Development Team', ko: '서울 · 개발팀' },
    period: { en: 'Oct 2025 – May 2026', ko: '2025.10 – 2026.05' },
    points: {
      en: [
        'FECO mobile app: rebuilt the energy management app for iOS and Android in Flutter with Riverpod. Live power gauge, usage and savings reports, alarms, sites and user management.',
        'IoT control: smart plugs, IR-controlled air conditioners, switches and Zigbee sensors through REST APIs, MQTT and an edge gateway, tested on real devices.',
        'Schedules: on/off and temperature schedules for device groups, with holidays excluded.',
        'AI energy automation: a reinforcement-learning prototype for temperature control with peak detection on live sensor data.',
        'Company websites: keicoplus.com with React, a NestJS and GraphQL backend and MongoDB, and keico.info with Next.js. Deployed with Docker and Nginx.',
        'Admin panel: news, products and customer messages with JWT login, status filters and image and video uploads.',
        'Technical documents: a comparison of native and Flutter development, the FECO data flows and the ERD.',
      ],
      ko: [
        'FECO 모바일 앱: iOS·Android 에너지 관리 앱을 Flutter와 Riverpod으로 리빌드. 실시간 전력 게이지, 사용량·절감량 리포트, 알람, 사업장·사용자 관리.',
        'IoT 제어: REST API, MQTT, 엣지 게이트웨이를 통한 스마트 플러그, IR 제어 에어컨, 스위치, Zigbee 센서 원격 제어. 실제 기기로 테스트.',
        '스케줄: 기기 그룹별 ON/OFF·온도 스케줄과 공휴일 제외 설정.',
        'AI 에너지 자동화: 실시간 센서 데이터의 피크를 감지하는 강화학습 온도 제어 프로토타입.',
        '기업 웹사이트: React, NestJS·GraphQL, MongoDB 기반 keicoplus.com과 Next.js 기반 keico.info. Docker·Nginx 배포.',
        '관리자 패널: JWT 로그인, 상태 필터, 이미지·영상 업로드를 갖춘 뉴스, 제품, 고객 문의 관리.',
        '기술 문서: 네이티브와 Flutter 비교 보고서, FECO 데이터 흐름도, ERD 작성.',
      ],
    },
    tags: ['Flutter', 'Dart', 'Riverpod', 'MQTT', 'Zigbee', 'REST', 'React', 'TypeScript', 'NestJS', 'GraphQL', 'MongoDB', 'Next.js', 'MUI', 'Docker', 'Nginx', 'AWS'],
  },
  {
    title: { en: 'Backend Developer', ko: '백엔드 개발자' },
    company: { en: 'Exadot LLC', ko: 'Exadot LLC' },
    about: {
      en: 'IT company with 60+ people building web, mobile, e-commerce and IoT products',
      ko: '웹, 모바일, 이커머스, IoT 제품을 개발하는 60명 이상 규모의 IT 기업',
    },
    place: { en: 'Tashkent · Remote', ko: '타슈켄트 · 원격' },
    period: { en: 'Aug 2023 – Jul 2025', ko: '2023.08 – 2025.07' },
    points: {
      en: [
        'Backend services: NestJS, Node.js, Spring Boot and Python for web, mobile, e-commerce and IoT projects.',
        'API design: GraphQL and REST APIs, with data models in PostgreSQL, MySQL and MongoDB.',
        'Security: login and access control with JWT, OAuth2 and Spring Security.',
        'Real-time features: live updates with WebSocket and Socket.IO, plus scheduled background jobs.',
        'Clean architecture: MVC and dependency injection in a monorepo, so the code stays easy to test and extend.',
        'Deployment: Docker services on AWS EC2 behind Nginx with CI/CD pipelines.',
        'Teamwork: remote work in an agile team on GitHub and GitLab.',
      ],
      ko: [
        '백엔드 서비스: 웹, 모바일, 이커머스, IoT 프로젝트용 서비스를 NestJS, Node.js, Spring Boot, Python으로 개발.',
        'API 설계: GraphQL·REST API 설계와 PostgreSQL, MySQL, MongoDB 데이터 모델링.',
        '보안: JWT, OAuth2, Spring Security 기반 로그인과 접근 제어.',
        '실시간 기능: WebSocket·Socket.IO 기반 실시간 업데이트와 예약 백그라운드 작업.',
        '클린 아키텍처: 모노레포에서 MVC와 의존성 주입을 적용해 테스트와 확장이 쉬운 코드 유지.',
        '배포: AWS EC2와 Nginx 환경에 CI/CD로 Docker 서비스 배포.',
        '협업: GitHub·GitLab 기반 애자일 팀에서 원격 근무.',
      ],
    },
    tags: ['NestJS', 'Node.js', 'Express', 'Spring Boot', 'GraphQL', 'REST', 'PostgreSQL', 'MySQL', 'MongoDB', 'JWT', 'OAuth2', 'WebSocket', 'Socket.IO', 'Docker', 'AWS EC2', 'Nginx', 'CI/CD'],
  },
  {
    title: { en: 'Frontend Developer', ko: '프론트엔드 개발자' },
    company: { en: 'Colibrisoft', ko: 'Colibrisoft' },
    about: {
      en: 'IT company with 30+ engineers and 50+ web and custom software projects',
      ko: '엔지니어 30명 이상, 웹·맞춤형 소프트웨어 프로젝트 50건 이상의 IT 기업',
    },
    place: { en: 'Tashkent · Remote', ko: '타슈켄트 · 원격' },
    period: { en: 'Nov 2021 – Feb 2023', ko: '2021.11 – 2023.02' },
    points: {
      en: [
        'Web apps: production single-page apps with React and TypeScript, built from Figma designs.',
        'State management: Redux Toolkit and the Context API for larger apps.',
        'Multilingual sites: translations and language switching with React-i18next.',
        '3D and animation: interactive 3D views with Three.js and React Three Fiber, and interface animation with Anime.js.',
        'Responsive layouts: Tailwind CSS and SCSS for desktop and mobile.',
        'Performance: refactored components and styles for faster loading and easier maintenance.',
      ],
      ko: [
        '웹 앱: Figma 디자인을 바탕으로 React와 TypeScript 기반 상용 SPA 개발.',
        '상태 관리: 규모가 큰 앱에 Redux Toolkit과 Context API 적용.',
        '다국어 사이트: React-i18next 기반 번역과 언어 전환 구현.',
        '3D·애니메이션: Three.js와 React Three Fiber 기반 인터랙티브 3D 화면, Anime.js 기반 UI 애니메이션.',
        '반응형 레이아웃: Tailwind CSS와 SCSS로 데스크톱과 모바일 지원.',
        '성능 개선: 컴포넌트와 스타일 리팩토링으로 로딩 속도와 유지보수성 향상.',
      ],
    },
    tags: ['React', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'Tailwind CSS', 'SCSS', 'Three.js', 'React Three Fiber', 'Anime.js', 'i18next', 'Figma'],
  },
];

export const education = [
  {
    school: { en: 'Jeonbuk National University', ko: '전북대학교' },
    degree: { en: 'B.E. Computer Science and Engineering · GPA 3.7', ko: '컴퓨터공학부 컴퓨터공학전공 학사 · 학점 3.7' },
    period: { en: '2019 – 2025', ko: '2019 – 2025' },
    place: { en: 'Jeonju, South Korea', ko: '대한민국 전주' } as L,
    years: '2019–2025',
    note: { en: 'Excellent Student Award 2023 (top 10 of the department)', ko: '2023 우수학생상 (학과 성적 상위 10명)' } as L | undefined,
  },
  {
    school: { en: 'Ferghana Polytechnic Institute', ko: '페르가나 공과대학교 (우즈베키스탄)' },
    degree: { en: 'B.E. Mechanical Engineering · GPA 3.9', ko: '기계공학 학사 · 학점 3.9' },
    period: { en: '2016 – 2019', ko: '2016 – 2019' },
    place: { en: 'Ferghana, Uzbekistan', ko: '우즈베키스탄 페르가나' } as L,
    years: '2016–2019',
    note: undefined as L | undefined,
  },
];

export type AchievementKind = 'degree' | 'award' | 'community' | 'code' | 'globe' | 'expo' | 'run';

export interface Achievement {
  kind: AchievementKind;
  /** Shown only when known. */
  year?: string;
  title: L;
  detail: L;
}

export const achievements: Achievement[] = [
  {
    kind: 'award',
    year: '2023',
    title: { en: 'Excellent Student Award', ko: '우수학생상' },
    detail: {
      en: 'Awarded by Jeonbuk National University for academic excellence. Ranked in the top 10 of the Computer Science department.',
      ko: '전북대학교가 학업 성과를 인정해 수여. 컴퓨터공학과 성적 상위 10위.',
    },
  },
  {
    kind: 'community',
    year: '2024',
    title: { en: 'WAYU city coordinator', ko: 'WAYU 전주 코디네이터' },
    detail: {
      en: 'Coordinated the Jeonju activities of the World Association of Youth of Uzbekistan, Korea branch. Recruited volunteers and organised community events.',
      ko: '우즈베키스탄 세계청년협회(WAYU) 한국 지부의 전주 지역 담당. 자원봉사자 모집과 커뮤니티 행사 기획·운영.',
    },
  },
  {
    kind: 'code',
    year: '2020',
    title: { en: 'National Youth Web Hackathon', ko: '전국 청년 웹 해커톤' },
    detail: {
      en: 'National web development competition in Uzbekistan. Built a working web app with my team and presented it at the event.',
      ko: '우즈베키스탄 전국 웹 개발 대회. 팀으로 웹 앱을 완성하고 현장에서 발표.',
    },
  },
  {
    kind: 'globe',
    year: '2026',
    title: { en: 'Global Seoul Supporter', ko: '글로벌 서울 서포터즈' },
    detail: {
      en: 'Selected to represent Uzbekistan among residents from 26 countries. Advises on making Seoul more inclusive, with the Seoul Metropolitan Government and IWIK.',
      ko: '26개국 외국인 주민 가운데 우즈베키스탄 대표로 선정. 서울특별시·IWIK와 함께 더 포용적인 서울을 위한 의견 제안.',
    },
  },
  {
    kind: 'run',
    year: '2026',
    title: { en: 'Full marathon finisher', ko: '풀코스 마라톤 완주' },
    detail: {
      en: 'Completed the full 42 km distance at the 2026 Hangang marathon in Seoul, one month after my first official race.',
      ko: '2026 서울 한강 마라톤 42km 풀코스 완주. 첫 공식 대회 이후 한 달 만의 기록.',
    },
  },
  {
    kind: 'run',
    year: '2026',
    title: { en: 'Trail marathons', ko: '트레일 마라톤' },
    detail: {
      en: 'Placed 26th of 213 runners in my first official trail race, an 11 km mountain course. Completed a 21 km half trail marathon the same month.',
      ko: '첫 공식 트레일 대회(11km 산악 코스)에서 213명 중 26위. 같은 달 21km 하프 트레일 마라톤 완주.',
    },
  },
];

export interface SkillGroup {
  key: string;
  code: string;
  items: string[];
  proof: L;
}

export const skills: SkillGroup[] = [
  {
    key: 'skills.robotics',
    code: 'ROBOT.APP',
    items: ['ROS 2', 'JAKA SDK', 'Cobot programming and teaching', 'JAKA block programming', 'Pick-and-place', 'Palletizing', 'Grippers', 'Hand-eye calibration', 'Inverse kinematics', 'Trajectory planning', 'Collision checks', 'Mapping and navigation', 'On-site commissioning'],
    proof: {
      en: 'Lumi pick-and-place with my own hand-eye calibration (3.3 mm), the Prinpia book palletizing cell and two cobots on a live factory line.',
      ko: '직접 구현한 핸드아이 캘리브레이션(3.3mm) 기반 Lumi 픽앤플레이스, Prinpia 도서 팔레타이징 셀, 실제 공장 라인의 협동로봇 2대.',
    },
  },
  {
    key: 'skills.physical',
    code: 'PHYS.AI',
    items: ['Reinforcement learning (PPO)', 'Teacher-student distillation', 'Imitation learning (DAgger)', 'Reward design', 'Domain randomization', 'NVIDIA Isaac Lab', 'MuJoCo', 'Sim-to-sim', 'Sim-to-real', 'Digital twin', 'ONNX', 'PyTorch', 'Humanoid locomotion', 'VLA models'],
    proof: {
      en: 'In Isaac Lab, the Lumi rose handover (94.1% teacher, 88.3% camera-only student) and colour sorting (97.4% and 92.1%). In MuJoCo, a digital twin of Lumi and a PiCar apple picker with 87 of 90 clean pick-ups.',
      ko: 'Isaac Lab의 Lumi 장미 전달(교사 94.1%, 카메라 전용 학생 88.3%)과 색상 분류(97.4%, 92.1%). MuJoCo의 Lumi 디지털 트윈과 90회 중 87회 성공한 PiCar 사과 집기.',
    },
  },
  {
    key: 'skills.vision',
    code: 'PERCEPT',
    items: ['OpenCV', 'YOLO', 'TensorRT', 'CUDA', 'RGB-D cameras', 'scikit-learn', 'Local LLMs (Ollama)', 'Speech recognition (whisper.cpp)', 'Text-to-speech'],
    proof: {
      en: 'Lumi runs speech, LLM, TTS and YOLO on the robot with no cloud. The factory line detects transparent parts at 99.7% accuracy.',
      ko: 'Lumi는 음성 인식, LLM, TTS, YOLO를 클라우드 없이 로봇에서 실행합니다. 공장 라인은 투명 부품을 99.7% 정확도로 판별합니다.',
    },
  },
  {
    key: 'skills.edge',
    code: 'EDGE.IO',
    items: ['NVIDIA Jetson AGX Thor', 'LS PLC (XGB, XG5000)', 'Modbus TCP / RTU', 'RS485', 'STM32', 'Sensors and conveyors', 'Safety interlocks', 'MQTT', 'Zigbee'],
    proof: {
      en: 'LS PLC over Modbus TCP on the factory line, an STM32 ultrasonic node on RS485 and Zigbee devices over MQTT in the KEICO energy app.',
      ko: '공장 라인의 Modbus TCP 기반 LS PLC 연동, RS485 기반 STM32 초음파 노드, KEICO 에너지 앱의 MQTT 기반 Zigbee 기기 제어.',
    },
  },
  {
    key: 'skills.software',
    code: 'SOFTWARE',
    items: ['Python', 'C++', 'TypeScript', 'Java', 'Dart', 'FastAPI', 'NestJS', 'Spring Boot', 'GraphQL', 'WebSocket', 'React', 'Next.js', 'Three.js', 'React Native', 'Flutter', 'PostgreSQL', 'MongoDB', 'MySQL', 'Docker', 'Nginx', 'AWS', 'CI/CD', 'Linux'],
    proof: {
      en: 'The REST API, web dashboard and React Native app for Lumi, the FECO app and keicoplus.com at KEICO, backend services at Exadot and React web apps at Colibrisoft.',
      ko: 'Lumi의 REST API, 웹 대시보드, React Native 앱, KEICO의 FECO 앱과 keicoplus.com, Exadot의 백엔드 서비스, Colibrisoft의 React 웹 앱.',
    },
  },
];

export interface CertImage {
  src: string;
  width: number;
  height: number;
  alt: L;
  kind: 'certificate' | 'badge';
}

export const certificates = [
  {
    id: 'google-pm',
    name: { en: 'Google Project Management Professional Certificate', ko: 'Google 프로젝트 관리 전문가 자격증' },
    issuer: 'Google · Coursera',
    issued: { en: 'Sep 2026', ko: '2026년 9월' },
    detail: {
      en: 'Seven courses: project initiation, planning, execution, Agile project management and a capstone. Covers risk management and stakeholder communication.',
      ko: '프로젝트 착수, 계획, 실행, 애자일 프로젝트 관리, 캡스톤으로 구성된 7개 과정. 리스크 관리와 이해관계자 커뮤니케이션 포함.',
    },
    verify: 'https://www.credly.com/go/mZNQ0bkLJx6YX6o7a5qKFg' as string | undefined,
    post: '/blog/2026-09-11-google-project-management-certificate/',
    accent: 'google',
    images: [
      {
        src: '/certificates/google-project-management.jpg', width: 484, height: 374, kind: 'certificate',
        alt: { en: 'Google Project Management Professional Certificate issued by Coursera to Tokhirbek Aminjonov', ko: 'Coursera에서 Tokhirbek Aminjonov에게 발급한 Google 프로젝트 관리 전문가 자격증' },
      },
      {
        src: '/certificates/google-pm-badge.png', width: 672, height: 352, kind: 'badge',
        alt: { en: 'Credly badge for the Google Project Management Professional Certificate', ko: 'Google 프로젝트 관리 전문가 자격증 Credly 배지' },
      },
    ] as CertImage[],
  },
  {
    id: 'udemy-prompt',
    name: { en: 'The Complete Prompt Engineering for AI Bootcamp (2025)', ko: 'The Complete Prompt Engineering for AI Bootcamp (2025)' },
    issuer: 'Udemy',
    issued: { en: 'Aug 2025', ko: '2025년 8월' },
    detail: {
      en: 'Prompt design strategies for ChatGPT and other LLMs. Applying AI in development and productivity work.',
      ko: 'ChatGPT 등 LLM을 위한 프롬프트 설계 전략과 개발·업무 생산성에 AI를 적용하는 방법.',
    },
    verify: 'https://www.udemy.com/certificate/UC-e5e3ffd0-7e82-42bc-9a83-e89dfb964d8d/' as string | undefined,
    post: '/blog/2025-08-24-prompt-engineering-bootcamp/',
    accent: 'udemy',
    images: [
      {
        src: '/certificates/udemy-prompt-engineering.jpg', width: 1600, height: 1190, kind: 'certificate',
        alt: { en: 'Udemy certificate of completion for The Complete Prompt Engineering for AI Bootcamp (2025)', ko: 'The Complete Prompt Engineering for AI Bootcamp (2025) Udemy 수료증' },
      },
    ] as CertImage[],
  },
];

export const languageTests = [
  { name: 'TOPIK', score: '4', unit: { en: 'Level', ko: '급' }, level: { en: 'Level 4', ko: '4급' }, date: { en: 'Oct 2026', ko: '2026년 10월' }, lang: { en: 'Korean', ko: '한국어' } },
];

/** Home page field footage: the two JAKA Lumi clips from Robot World 2026. */
export const videos = [
  { id: 'NT1QNNQaFak', title: { en: 'JAKA Lumi at Robot World 2026 (Part 1)', ko: '로보월드 2026의 JAKA Lumi (1부)' }, project: 'jaka-lumi' },
  { id: 'bOgMzCQHOGQ', title: { en: 'JAKA Lumi at Robot World 2026 (Part 2)', ko: '로보월드 2026의 JAKA Lumi (2부)' }, project: 'jaka-lumi' },
];

export const techMarquee = [
  'ROS 2', 'JAKA SDK', 'NVIDIA Jetson Thor', 'YOLO', 'TensorRT', 'OpenCV', 'MuJoCo', 'Isaac Lab', 'PPO', 'Teacher-student', 'Sim-to-real', 'ONNX',
  'whisper.cpp', 'Ollama', 'LS PLC', 'Modbus TCP', 'STM32', 'FastAPI', 'React Native', 'Flutter', 'Docker', 'C++', 'Python',
];
