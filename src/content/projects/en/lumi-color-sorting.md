---
title: "Lumi colour sorting with reinforcement learning"
outcome: "A learned policy picks balls from a tray and drops each one into the box of its colour."
order: 9
group: physical-ai
org: "Cutshion"
featured: false
period: "Nov 2026 – Dec 2026"
status: "Training complete"
client: "Cutshion (in-house R&D)"
role: "Built it alone: simulation scene, rewards, PPO training, teacher-student distillation and MuJoCo cross-check"
cover: "/projects/lumi-color-sorting/carry.webp"
coverPos: "50% 60%"
coverAlt: "Simulated Lumi carrying a red ball to the red box in Isaac Lab"
clip: { src: "/projects/lumi-color-sorting/isaac-run.mp4", poster: "/projects/lumi-color-sorting/carry.webp", caption: "The student policy sorting three trays in Isaac Lab, real time, with every failure kept", wide: true }
gallery:
  - { src: "/projects/lumi-color-sorting/pick.webp", alt: "Simulated Lumi reaching for a ball in the tray" }
tags: ["Isaac Lab", "PPO", "Teacher-student", "Pick-and-place", "PyTorch", "MuJoCo", "Domain randomization"]
results:
  - { value: "97.4%", label: "Teacher success in Isaac Lab (997/1024)" }
  - { value: "92.1%", label: "Camera-only student (943/1024)" }
  - { value: "95.6%", label: "Balls in the right box in MuJoCo, retries" }
  - { value: "1024", label: "Scenes training in parallel" }
flow:
  - "The camera gives each ball's position and colour"
  - "Plain code picks the next ball and its box"
  - "The learned policy reaches, grasps and lifts it"
  - "It carries the ball to the box and lets go"
stack:
  - { group: "Robot learning", items: ["PPO (rsl_rl)", "Teacher-student distillation", "Curriculum", "Domain randomization", "PyTorch"] }
  - { group: "Simulation", items: ["NVIDIA Isaac Lab", "Newton physics", "MuJoCo", "MJCF"] }
  - { group: "Robot / Hardware", items: ["JAKA Lumi", "Zimmer gripper", "RGB-D torso camera", "NVIDIA Jetson AGX Thor"] }
---

## Problem

- **Small moving targets.** Rubber balls lie close together in a tray and roll when the fingers touch them.
- **Real sensing.** The policy has to work with a camera estimate that is late and off by several millimetres.

## What I built

- **Split of work.** The colour rule is plain code. The policy learns the hard part: reach, grasp, lift, carry and release.
- **Teacher and student.** A teacher learns from exact ball positions. The student learns from it and sees only what the camera would give.
- **MuJoCo twin.** The same scene in a second physics engine. The simulated arm matches the real controller within 0.03 mm.
- **Contact tuning.** I found balls sinking into the tray through contacts that were too soft and rebuilt them. The task became harder and more realistic.

## Results

- **As trained.** 97.4% for the teacher and 92.1% for the student over 1,024 episodes each.
- **Strict setting.** With the stiffer contacts and the robot's smoothing filter the student sorts 79.3% of 256 single balls. The video shows this setting.
