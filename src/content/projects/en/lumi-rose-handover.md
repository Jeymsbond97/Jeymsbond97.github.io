---
title: "Lumi rose hand-over with reinforcement learning"
outcome: "A policy trained in NVIDIA Isaac Lab picks a rose off a table and offers it to a person."
order: 7
group: physical-ai
org: "Cutshion"
featured: true
period: "Dec 2026"
status: "Training complete"
client: "Cutshion (in-house R&D)"
role: "Built it alone: simulation scene, rewards, PPO training, teacher-student distillation, MuJoCo cross-check, and the camera-guided hand-over on the real robot"
cover: "/projects/lumi-rose-handover/offer.webp"
coverPos: "60% 40%"
coverAlt: "Simulated Lumi holding a rose upright in front of a person in Isaac Lab"
clip: { src: "/projects/lumi-rose-handover/showcase.mp4", poster: "/projects/lumi-rose-handover/offer.webp", caption: "Teacher and student policies in NVIDIA Isaac Lab, real time and uncut within each try", wide: true }
gallery:
  - { src: "/projects/lumi-rose-handover/parallel.webp", alt: "16 of the parallel training scenes in Isaac Lab" }
  - { src: "/projects/lumi-rose-handover/grasp.webp", alt: "The camera-only student closing the gripper on the thin stalk" }
  - { src: "/projects/lumi-rose-handover/results.webp", alt: "Measured success of the teacher and the student in Isaac Lab" }
tags: ["Isaac Lab", "PPO", "Teacher-student", "Sim-to-real", "PyTorch", "MuJoCo", "ONNX", "Domain randomization"]
results:
  - { value: "94.1%", label: "Teacher success in Isaac Lab (241/256)" }
  - { value: "88.3%", label: "Camera-only student (226/256)" }
  - { value: "512", label: "Robots training in parallel" }
  - { value: "0.04 ms", label: "Policy step on the robot's CPU" }
flow:
  - "The torso or wrist camera finds the rose on the table"
  - "The arm reaches the thin stalk and closes the gripper"
  - "It lifts the rose and turns the bloom up"
  - "It holds the rose still at the person's hand"
  - "After a slip it goes back and tries again"
stack:
  - { group: "Robot learning", items: ["PPO (rsl_rl)", "Teacher-student distillation (DAgger)", "Reward design", "Domain randomization", "GRU policy", "PyTorch"] }
  - { group: "Simulation", items: ["NVIDIA Isaac Lab", "Newton physics", "MuJoCo", "MJCF / USD"] }
  - { group: "Deployment", items: ["ONNX", "NVIDIA Jetson AGX Thor", "Safety checks before every move"] }
  - { group: "Robot / Hardware", items: ["JAKA Lumi", "Zimmer two-jaw gripper", "RGB-D torso camera", "Wrist camera"] }
---

## Problem

- **Thin and light.** The stalk is 4 mm thick, and the rose slips and turns when it is touched.
- **Any pose.** The rose can lie anywhere on the table in any direction, so one taught position is not enough.
- **Limited view.** The robot only sees the rose through its cameras, late, with noise and sometimes not at all.

## What I built

- **Training scene.** Lumi, the table and the rose in NVIDIA Isaac Lab, with 512 robots training at once.
- **Reward design.** Each step towards the hand-over pays: hold, lift, bloom up, at the person, still for 1 s. Drops, table pressure and jerky moves cost.
- **Teacher.** Learned with PPO from the simulator's exact rose state over about 8,000 iterations.
- **Student.** Distilled from the teacher, then trained further with PPO. It gets only what Lumi's cameras and joints can give, and a small memory keeps the rose's place while the hand hides it.
- **Domain randomization.** Rose mass and friction, table height, gripper timing, command delay, camera noise and lost detections change in every episode.
- **Second simulator.** The same policy runs in MuJoCo to check that it does not rely on one physics engine.
- **On the real Lumi.** The hand-over also runs on the robot with planned, camera-guided motion. Lumi finds the rose, picks it by the stalk, offers it to the nearest person and lets go on "thank you".

## Results

- **Teacher.** 94.1% of 256 test episodes in Isaac Lab, 89.8% with the robot's smoothing filter.
- **Student, cameras only.** 88.3% of 256 episodes, 81.2% with the robot's smoothing filter.
- **Safety.** The arm never touched its own body in these tests.
