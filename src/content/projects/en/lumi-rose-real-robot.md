---
title: "Lumi rose handover on the real robot"
outcome: "Lumi finds a rose on the table, grasps its thin stalk and hands it to the nearest person. 82% success over 50 trials."
order: 7
group: physical-ai
org: "Cutshion"
featured: true
period: "Dec 2026"
status: "Running on the real robot"
client: "Cutshion (in-house R&D)"
role: "Built it alone: policy training, deployment on the robot, camera detection, the handover sequence, voice release and the trials"
cover: "/projects/lumi-rose-real-robot/offer.webp"
coverPos: "75% 30%"
coverAlt: "The real Lumi holding a red rose upright at the Cutshion office"
clip: { src: "/projects/lumi-rose-real-robot/real-robot.mp4", poster: "/projects/lumi-rose-real-robot/offer.webp", caption: "The real Lumi picking up a rose at the Cutshion office", wide: true, real: true }
gallery:
  - { src: "/projects/lumi-rose-real-robot/search.webp", alt: "Lumi moving its arm over the table to find the rose" }
  - { src: "/projects/lumi-rose-real-robot/grasp.webp", alt: "The gripper closing on the rose stalk" }
  - { src: "/projects/lumi-rose-real-robot/lift.webp", alt: "Lumi lifting the rose off the table" }
tags: ["Sim-to-real", "Reinforcement learning", "RGB-D vision", "Grasping", "Human-robot interaction", "Jetson AGX Thor", "JAKA Lumi"]
results:
  - { value: "82%", label: "Real-robot success (41/50 trials)" }
  - { value: "~6 pts", label: "Sim-to-real gap (88.3% in simulation)" }
  - { value: "10", label: "Rose positions tested" }
  - { value: "0.04 ms", label: "Policy step on the robot's computer" }
flow:
  - "The torso camera finds the rose on the table"
  - "If the rose is hidden, the arm searches with the wrist camera"
  - "The gripper lines up with the stalk and closes gently"
  - "Lumi finds the nearest person and offers the rose"
  - "It lets go only after hearing \"thank you\""
stack:
  - { group: "Robot learning", items: ["PPO", "Teacher-student distillation", "Domain randomization", "Sim-to-real"] }
  - { group: "Perception", items: ["RGB-D torso camera", "Wrist camera", "Person detection", "Speech recognition"] }
  - { group: "Robot / Hardware", items: ["JAKA Lumi", "Two-jaw gripper", "NVIDIA Jetson AGX Thor"] }
---

## Problem

- **From simulation to hardware.** A grasp that works in simulation still has to work with real cameras, real friction and a real gripper.
- **Delicate object.** The stalk is 4 mm thick, and the rose slips or turns when it is touched.
- **People.** The robot has to offer the rose to a person and know when to let go.

## What I built

- **Policy.** Trained on 512 parallel robots in NVIDIA Isaac Lab, then distilled into a student that relies only on what Lumi's cameras see. Details: [training in Isaac Lab](/projects/lumi-rose-handover/).
- **Finding the rose.** The torso camera looks first. If its view is blocked, the arm moves and searches with the wrist camera.
- **Grasp.** The gripper lines up with the stalk and closes on it without crushing it.
- **Hand-over.** Lumi finds the nearest person, offers the rose and releases it only on "thank you".

## Results

- **Real robot.** 41 of 50 trials succeeded (82%, 95% CI 69 to 90%) across the same 10 rose positions.
- **Sim-to-real gap.** About 6 points below the 88.3% the same student reached in simulation.
- **Where it failed.** Nearly all failures came after the grasp, when the rose slipped while being lifted or carried.
- **What it showed.** Grip friction and grip force are the parameters to correct in the simulation next.
