---
title: "강화학습 기반 Lumi 장미 전달"
outcome: "NVIDIA Isaac Lab에서 학습한 정책이 테이블 위의 장미를 집어 사람에게 건넵니다."
order: 7
group: physical-ai
org: "쿳션"
featured: true
period: "2026년 12월"
status: "학습 완료"
client: "쿳션 (사내 R&D)"
role: "단독 개발: 시뮬레이션 환경, 보상 설계, PPO 학습, 교사-학생 증류, MuJoCo 교차 검증, 실제 로봇의 카메라 기반 장미 전달"
cover: "/projects/lumi-rose-handover/offer.webp"
coverPos: "60% 40%"
coverAlt: "Isaac Lab에서 사람 앞에 장미를 세워 들고 있는 시뮬레이션 Lumi"
clip: { src: "/projects/lumi-rose-handover/showcase.mp4", poster: "/projects/lumi-rose-handover/offer.webp", caption: "NVIDIA Isaac Lab의 교사·학생 정책. 각 시도는 실시간, 무편집", wide: true }
gallery:
  - { src: "/projects/lumi-rose-handover/parallel.webp", alt: "Isaac Lab 병렬 학습 환경 중 16개" }
  - { src: "/projects/lumi-rose-handover/grasp.webp", alt: "카메라 정보만 쓰는 학생 정책이 가는 줄기를 잡는 장면" }
  - { src: "/projects/lumi-rose-handover/results.webp", alt: "Isaac Lab에서 측정한 교사·학생 정책의 성공률" }
tags: ["Isaac Lab", "PPO", "Teacher-student", "Sim-to-real", "PyTorch", "MuJoCo", "ONNX", "Domain randomization"]
results:
  - { value: "94.1%", label: "Isaac Lab 교사 정책 성공률 (241/256)" }
  - { value: "88.3%", label: "카메라 전용 학생 정책 (226/256)" }
  - { value: "512", label: "동시에 학습하는 로봇 수" }
  - { value: "0.04 ms", label: "로봇 CPU에서 정책 1스텝 실행 시간" }
flow:
  - "몸통 또는 손목 카메라로 테이블 위 장미 탐색"
  - "가는 줄기로 팔을 뻗어 그리퍼로 파지"
  - "장미를 들어 올려 꽃이 위로 가도록 회전"
  - "사람 손 앞에서 흔들림 없이 유지"
  - "미끄러지면 돌아가 다시 시도"
stack:
  - { group: "로봇 학습", items: ["PPO (rsl_rl)", "교사-학생 증류 (DAgger)", "보상 설계", "도메인 랜덤화", "GRU 정책", "PyTorch"] }
  - { group: "시뮬레이션", items: ["NVIDIA Isaac Lab", "Newton physics", "MuJoCo", "MJCF / USD"] }
  - { group: "배포", items: ["ONNX", "NVIDIA Jetson AGX Thor", "모든 동작 전 안전 검사"] }
  - { group: "로봇·하드웨어", items: ["JAKA Lumi", "Zimmer 2지 그리퍼", "RGB-D 몸통 카메라", "손목 카메라"] }
---

## 문제

- **가늘고 가벼운 물체.** 줄기 두께가 4mm이고, 닿으면 장미가 미끄러지고 돌아갑니다.
- **임의의 자세.** 장미가 테이블 어디에 어떤 방향으로든 놓일 수 있어 티칭한 위치 하나로는 부족합니다.
- **제한된 시야.** 로봇은 카메라로만 장미를 보며, 정보가 늦고 노이즈가 있고 때로는 끊깁니다.

## 제가 만든 것

- **학습 환경.** NVIDIA Isaac Lab에 Lumi, 테이블, 장미를 구현하고 로봇 512대를 동시에 학습.
- **보상 설계.** 파지, 들기, 꽃 세우기, 사람 앞 도달, 1초 정지까지 단계마다 보상. 낙하, 테이블 압박, 급격한 움직임은 감점.
- **교사 정책.** 시뮬레이터의 정확한 장미 상태를 입력으로 PPO 약 8,000회 반복 학습.
- **학생 정책.** 교사 정책에서 증류한 뒤 PPO로 추가 학습. Lumi의 카메라와 관절에서 얻을 수 있는 정보만 사용하며, 손이 장미를 가려도 메모리로 위치를 기억.
- **도메인 랜덤화.** 장미 무게와 마찰, 테이블 높이, 그리퍼 시간, 명령 지연, 카메라 노이즈, 검출 누락을 에피소드마다 변경.
- **두 번째 시뮬레이터.** 같은 정책을 MuJoCo에서 실행해 특정 물리 엔진에만 의존하지 않는지 확인.
- **실제 Lumi.** 실제 로봇에서는 카메라 기반 계획 동작으로 장미를 전달합니다. 장미를 찾아 줄기를 잡고 가장 가까운 사람에게 내밀며, "감사합니다"를 들으면 놓습니다.

## 결과

- **교사 정책.** Isaac Lab 테스트 256회 중 94.1%, 로봇용 스무딩 필터 적용 시 89.8%.
- **학생 정책(카메라 전용).** 256회 중 88.3%, 로봇용 스무딩 필터 적용 시 81.2%.
- **안전.** 이 테스트에서 팔이 로봇 몸체에 닿은 경우는 없었습니다.
