---
title: "실제 로봇에서의 Lumi 장미 전달"
outcome: "Lumi가 테이블 위의 장미를 찾아 가는 줄기를 잡고 가장 가까운 사람에게 건넵니다. 50회 시험 성공률 82%."
order: 7
group: physical-ai
org: "쿳션"
featured: true
period: "2026년 12월"
status: "실제 로봇에서 동작"
client: "쿳션 (사내 R&D)"
role: "단독 개발: 정책 학습, 로봇 배포, 카메라 검출, 전달 시퀀스, 음성 기반 놓기, 실물 시험"
cover: "/projects/lumi-rose-real-robot/offer.webp"
coverPos: "75% 30%"
coverAlt: "쿳션 사무실에서 붉은 장미를 세워 든 실제 Lumi"
clip: { src: "/projects/lumi-rose-real-robot/real-robot.mp4", poster: "/projects/lumi-rose-real-robot/offer.webp", caption: "쿳션 사무실에서 장미를 집는 실제 Lumi", wide: true, real: true }
gallery:
  - { src: "/projects/lumi-rose-real-robot/search.webp", alt: "테이블 위로 팔을 움직여 장미를 찾는 Lumi" }
  - { src: "/projects/lumi-rose-real-robot/grasp.webp", alt: "장미 줄기를 잡는 그리퍼" }
  - { src: "/projects/lumi-rose-real-robot/lift.webp", alt: "테이블에서 장미를 들어 올리는 Lumi" }
tags: ["Sim-to-real", "Reinforcement learning", "RGB-D vision", "Grasping", "Human-robot interaction", "Jetson AGX Thor", "JAKA Lumi"]
results:
  - { value: "82%", label: "실제 로봇 성공률 (50회 중 41회)" }
  - { value: "~6%p", label: "Sim-to-real 격차 (시뮬레이션 88.3%)" }
  - { value: "10", label: "시험한 장미 위치 수" }
  - { value: "0.04 ms", label: "로봇 컴퓨터에서 정책 1스텝 실행 시간" }
flow:
  - "몸통 카메라로 테이블 위 장미 탐색"
  - "가려져 있으면 팔을 움직여 손목 카메라로 탐색"
  - "그리퍼를 줄기에 맞추고 부드럽게 파지"
  - "가장 가까운 사람을 찾아 장미를 내밀기"
  - "\"감사합니다\"를 들은 뒤에만 놓기"
stack:
  - { group: "로봇 학습", items: ["PPO", "교사-학생 증류", "도메인 랜덤화", "Sim-to-real"] }
  - { group: "인식", items: ["RGB-D 몸통 카메라", "손목 카메라", "사람 검출", "음성 인식"] }
  - { group: "로봇·하드웨어", items: ["JAKA Lumi", "2지 그리퍼", "NVIDIA Jetson AGX Thor"] }
---

## 문제

- **시뮬레이션에서 하드웨어로.** 시뮬레이션에서 성공한 파지가 실제 카메라, 마찰, 그리퍼에서도 동작해야 합니다.
- **섬세한 물체.** 줄기 두께가 4mm이고, 닿으면 장미가 미끄러지거나 돌아갑니다.
- **사람과의 상호작용.** 로봇이 사람에게 장미를 내밀고 언제 놓을지 판단해야 합니다.

## 제가 만든 것

- **정책.** NVIDIA Isaac Lab에서 로봇 512대로 병렬 학습한 뒤, Lumi의 카메라 정보에만 의존하는 학생 정책으로 증류. 자세한 내용: [Isaac Lab 학습](/ko/projects/lumi-rose-handover/).
- **장미 탐색.** 먼저 몸통 카메라로 찾고, 시야가 가려지면 팔을 움직여 손목 카메라로 탐색.
- **파지.** 그리퍼를 줄기에 맞추고 손상 없이 잡기.
- **전달.** 가장 가까운 사람을 찾아 장미를 내밀고, "감사합니다"를 들었을 때만 놓기.

## 결과

- **실제 로봇.** 동일한 10개 위치에서 50회 중 41회 성공 (82%, 95% 신뢰구간 69~90%).
- **Sim-to-real 격차.** 같은 학생 정책의 시뮬레이션 성공률 88.3%보다 약 6%p 낮음.
- **실패 원인.** 거의 모두 파지 이후 장미를 들거나 옮기는 중의 미끄러짐.
- **확인한 점.** 시뮬레이션에서 다음으로 보정할 값은 그리퍼 마찰과 파지력.
