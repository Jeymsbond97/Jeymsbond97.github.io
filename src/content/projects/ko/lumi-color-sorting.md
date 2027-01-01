---
title: "강화학습 기반 Lumi 색상 분류"
outcome: "학습된 정책이 트레이의 공을 집어 같은 색 상자에 넣습니다."
order: 9
group: physical-ai
org: "쿳션"
featured: false
period: "2026년 11월 – 2026년 12월"
status: "학습 완료"
client: "쿳션 (사내 R&D)"
role: "단독 개발: 시뮬레이션 환경, 보상 설계, PPO 학습, 교사-학생 증류, MuJoCo 교차 검증"
cover: "/projects/lumi-color-sorting/carry.webp"
coverPos: "50% 60%"
coverAlt: "Isaac Lab에서 빨간 공을 빨간 상자로 옮기는 시뮬레이션 Lumi"
clip: { src: "/projects/lumi-color-sorting/isaac-run.mp4", poster: "/projects/lumi-color-sorting/carry.webp", caption: "Isaac Lab에서 트레이 3개를 분류하는 학생 정책. 실시간이며 실패 장면도 그대로 포함", wide: true }
gallery:
  - { src: "/projects/lumi-color-sorting/pick.webp", alt: "트레이의 공으로 팔을 뻗는 시뮬레이션 Lumi" }
tags: ["Isaac Lab", "PPO", "Teacher-student", "Pick-and-place", "PyTorch", "MuJoCo", "Domain randomization"]
results:
  - { value: "97.4%", label: "Isaac Lab 교사 정책 성공률 (997/1024)" }
  - { value: "92.1%", label: "카메라 전용 학생 정책 (943/1024)" }
  - { value: "95.6%", label: "MuJoCo에서 올바른 상자에 넣은 공 (재시도 포함)" }
  - { value: "1024", label: "동시에 학습하는 환경 수" }
flow:
  - "카메라로 공의 위치와 색상 파악"
  - "일반 코드가 다음 공과 상자를 선택"
  - "학습된 정책이 접근, 파지, 들기 수행"
  - "상자로 옮겨 공을 놓기"
stack:
  - { group: "로봇 학습", items: ["PPO (rsl_rl)", "교사-학생 증류", "커리큘럼", "도메인 랜덤화", "PyTorch"] }
  - { group: "시뮬레이션", items: ["NVIDIA Isaac Lab", "Newton physics", "MuJoCo", "MJCF"] }
  - { group: "로봇·하드웨어", items: ["JAKA Lumi", "Zimmer 그리퍼", "RGB-D 몸통 카메라", "NVIDIA Jetson AGX Thor"] }
---

## 문제

- **작고 구르는 물체.** 고무공이 트레이에 가깝게 모여 있고 손가락이 닿으면 굴러갑니다.
- **현실적인 센서 조건.** 늦고 수 밀리미터 오차가 있는 카메라 추정값으로도 동작해야 합니다.

## 제가 만든 것

- **역할 분리.** 색상 규칙은 일반 코드로 처리하고, 정책은 어려운 부분인 접근, 파지, 들기, 운반, 놓기를 학습.
- **교사와 학생.** 교사는 정확한 공 위치로 학습. 학생은 교사에게 배우며 카메라가 줄 수 있는 정보만 사용.
- **MuJoCo 트윈.** 같은 장면을 두 번째 물리 엔진에 구현. 시뮬레이션 팔은 실제 컨트롤러와 0.03mm 이내로 일치.
- **접촉 모델 개선.** 접촉이 너무 부드러워 공이 트레이에 파고드는 문제를 찾아 다시 설정. 작업이 더 어렵고 현실에 가까워졌습니다.

## 결과

- **학습 환경 기준.** 각 1,024회 테스트에서 교사 97.4%, 학생 92.1%.
- **엄격한 조건.** 더 단단한 접촉과 로봇용 스무딩 필터를 적용하면 학생 정책이 단일 공 256회 중 79.3%를 분류. 영상은 이 조건입니다.
