---
title: "KEICO PLUS 웹사이트와 관리자 패널"
outcome: "자체 백엔드와 뉴스·제품 관리자 패널을 갖춘 한국어·영어 기업 웹사이트입니다."
order: 13
group: software
org: "KEICO"
featured: false
period: "2025년 11월 – 2026년 3월"
status: "keicoplus.com 운영 중"
client: "KEICO"
role: "풀스택 개발: 웹사이트 페이지, NestJS GraphQL 백엔드, 관리자 패널, 배포"
team: "KEICO 개발팀"
cover: "/projects/keicoplus-web/home.webp"
coverAlt: "지구본 애니메이션이 있는 keicoplus.com 홈 화면"
gallery:
  - { src: "/projects/keicoplus-web/admin.webp", alt: "뉴스 상태, 필터, 게시 기능이 있는 관리자 패널" }
  - { src: "/projects/keicoplus-web/zero-energy.webp", alt: "제로에너지건물 사업 소개 페이지" }
tags: ["NestJS", "GraphQL", "React", "TypeScript", "MongoDB", "Docker", "Nginx", "i18n"]
results:
  - { value: "2", label: "지원 언어(한국어, 영어)" }
  - { value: "3", label: "관리 모듈(뉴스, 제품, 문의)" }
flow:
  - "담당자가 관리자 패널에서 뉴스·제품 작성"
  - "GraphQL API가 로그인을 확인하고 저장"
  - "웹사이트에 새 콘텐츠 즉시 반영"
  - "방문자 문의를 관리자 패널에서 확인"
stack:
  - { group: "프론트엔드", items: ["React", "TypeScript", "Vite", "Tailwind CSS", "Three.js", "Framer Motion", "i18next"] }
  - { group: "백엔드", items: ["NestJS", "GraphQL (Apollo)", "MongoDB", "Mongoose", "JWT", "파일 업로드"] }
  - { group: "관리자", items: ["React", "MUI", "Apollo Client"] }
  - { group: "배포", items: ["Docker Compose", "Nginx", "Linux"] }
---

## 문제

- **개발자 없이 콘텐츠 관리.** 코드를 수정하지 않고 뉴스와 제품을 게시할 수 있어야 했습니다.
- **두 언어, 모든 화면.** 모든 페이지가 한국어와 영어, 데스크톱과 휴대폰에서 동작해야 했습니다.

## 제가 만든 것

- **웹사이트.** 애니메이션, 반응형 레이아웃, 언어 전환을 갖춘 회사, 사업, 제품, 뉴스 페이지.
- **GraphQL 백엔드.** 뉴스, 제품, 문의용 NestJS 모듈. 입력 검증, 이미지·영상 업로드, 이메일 알림.
- **관리자 패널.** JWT 로그인 기반 콘텐츠 작성, 수정, 중지, 게시. 상태 필터와 정렬.
- **배포.** Linux 서버에서 Nginx와 Docker Compose로 운영.
- **keico.info.** Next.js로 개발한 두 번째 기업 웹사이트.
