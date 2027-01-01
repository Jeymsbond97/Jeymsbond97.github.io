---
title: "Carmart 자동차 거래 플랫폼"
outcome: "차량 등록, 검색, 커뮤니티, 실시간 채팅, 관리자 패널을 갖춘 풀스택 플랫폼입니다."
order: 15
group: software
featured: false
period: "2025"
status: "개발 완료"
client: "개인 프로젝트"
role: "단독 개발: NestJS 모노레포 백엔드, Next.js 프론트엔드, 관리자 패널, 배포"
cover: "/projects/carmart/cover.webp"
coverAlt: "데스크톱 화면에 표시된 Carmart 홈 화면과 차량 검색"
gallery:
  - { src: "/projects/carmart/blog.webp", alt: "좋아요와 댓글이 있는 커뮤니티 글" }
  - { src: "/projects/carmart/feature.webp", alt: "제원이 표시된 추천 차량 영역" }
tags: ["NestJS", "GraphQL", "Next.js", "TypeScript", "MongoDB", "WebSocket", "Docker", "i18n"]
results:
  - { value: "3", label: "지원 언어(영어, 한국어, 러시아어)" }
  - { value: "2", label: "모노레포 서비스(API, 배치)" }
flow:
  - "딜러가 가입하고 차량 등록"
  - "구매자가 필터, 좋아요, 댓글, 팔로우 사용"
  - "방문자가 실시간 채팅으로 대화"
  - "배치 작업이 인기 차량과 딜러 순위 계산"
  - "관리자가 사용자, 매물, 글 관리"
stack:
  - { group: "프론트엔드", items: ["Next.js", "React", "TypeScript", "MUI", "SCSS", "Apollo Client", "Three.js"] }
  - { group: "백엔드", items: ["NestJS", "GraphQL", "MongoDB", "Mongoose", "WebSocket", "JWT", "예약 작업"] }
  - { group: "배포", items: ["Docker Compose", "Linux VPS"] }
---

## 목표

- **완결된 제품.** 데이터베이스 모델부터 배포된 사이트까지 거래 플랫폼 전체를 직접 구현.

## 제가 만든 것

- **매물.** 브랜드, 모델, 가격별 차량 등록, 수정, 필터. 관심 차량과 최근 본 차량.
- **커뮤니티.** 글, 댓글, 좋아요, 팔로우.
- **실시간 채팅.** WebSocket 기반 실시간 메시지.
- **권한.** 사용자, 딜러, 관리자 계정과 보호된 요청의 권한 검사.
- **배치 서버.** 인기 매물과 딜러 순위를 계산하는 예약 작업.
- **관리자 패널.** 사용자, 매물, 글, 공지를 한곳에서 관리.
