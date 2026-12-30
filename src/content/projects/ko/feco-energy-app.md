---
title: "FECO 에너지 관리 앱"
outcome: "건물의 에너지 사용량을 확인하고 IoT 기기를 원격 제어하는 Flutter 앱입니다."
order: 12
group: software
org: "KEICO"
featured: false
period: "2025년 10월 – 2026년 5월"
status: "리빌드 완료 · 출시 준비"
client: "KEICO (자사 제품)"
role: "Flutter 모바일 앱 리빌드: 화면, 상태 관리, REST API 연동, 기기 제어, 스케줄, 리포트"
cover: "/projects/feco-energy-app/home-report.webp"
coverAlt: "FECO 앱 홈 화면의 실시간 전력 게이지와 일간 에너지 리포트"
gallery:
  - { src: "/projects/feco-energy-app/schedule-splash.webp", alt: "기기 그룹의 주간 ON/OFF 스케줄과 시작 화면" }
tags: ["Flutter", "Dart", "Riverpod", "REST API", "MQTT", "Zigbee", "IoT", "iOS / Android"]
results:
  - { value: "2", label: "코드베이스 하나로 지원하는 플랫폼" }
  - { value: "3", label: "원격 제어하는 IoT 기기 종류" }
flow:
  - "센서와 플러그가 건물 내 게이트웨이로 데이터 전송"
  - "게이트웨이가 클라우드 서버로 전달"
  - "앱에서 실시간 전력, 절감량, 리포트 확인"
  - "사용자가 기기를 제어하거나 스케줄 설정"
  - "명령이 게이트웨이를 거쳐 기기로 전달"
stack:
  - { group: "모바일", items: ["Flutter", "Dart", "Riverpod", "go_router", "fl_chart", "다국어 지원"] }
  - { group: "연동", items: ["REST API", "MQTT", "엣지 게이트웨이", "Zigbee"] }
  - { group: "기기", items: ["스마트 플러그", "IR 컨트롤러", "온도 센서", "벽 스위치"] }
  - { group: "AI 프로토타입", items: ["강화학습", "피크 감지", "온도 임계값"] }
---

## 문제

- **여러 기기를 한곳에서.** 건물 운영자는 플러그, 에어컨, 센서, 스위치를 앱 하나로 관리해야 합니다.
- **기존 앱의 한계.** 이전 버전은 확장이 어려워 iOS와 Android를 함께 지원하는 새 앱이 필요했습니다.

## 제가 만든 것

- **에너지 모니터링.** 실시간 전력 게이지, 일·월·연간 사용량, 절감량, 탄소 배출량, 차트 리포트.
- **원격 제어.** 스마트 플러그, IR 제어 에어컨, 스위치를 개별 또는 그룹으로 제어.
- **스케줄.** 기기 그룹별 ON/OFF·온도 스케줄, 공휴일 제외 설정.
- **계정과 사업장.** 로그인, 회원가입, 사업장, 사용자 관리, 설정.
- **기능 단위 구조.** 기능별로 데이터, 상태, 화면을 분리하고 Riverpod으로 상태 관리.
- **AI 온도 제어.** 실시간 센서 데이터에서 온도 피크를 감지하는 강화학습 프로토타입.
- **기술 문서.** 네이티브와 Flutter 비교 보고서, 데이터 흐름도, ERD 작성.
