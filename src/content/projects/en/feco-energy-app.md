---
title: "FECO energy management app"
outcome: "A Flutter app to watch a building's energy use and control its IoT devices remotely."
order: 13
group: software
org: "KEICO"
featured: false
period: "Oct 2025 – May 2026"
status: "Release-ready rebuild"
client: "KEICO (in-house product)"
role: "Rebuilt the mobile app in Flutter: screens, state management, REST API integration, device control, schedules and reports"
cover: "/projects/feco-energy-app/home-report.webp"
coverAlt: "FECO app: live power gauge on the home screen and the daily energy report"
gallery:
  - { src: "/projects/feco-energy-app/schedule-splash.webp", alt: "Weekly on/off schedule of a device group and the start screen" }
tags: ["Flutter", "Dart", "Riverpod", "REST API", "MQTT", "Zigbee", "IoT", "iOS / Android"]
results:
  - { value: "2", label: "Platforms from one codebase" }
  - { value: "3", label: "IoT device types controlled remotely" }
flow:
  - "Sensors and plugs report to a gateway in the building"
  - "The gateway sends the data to the cloud server"
  - "The app shows live power, savings and reports"
  - "The user switches devices or sets a schedule"
  - "The command goes back through the gateway"
stack:
  - { group: "Mobile", items: ["Flutter", "Dart", "Riverpod", "go_router", "fl_chart", "Localization"] }
  - { group: "Integration", items: ["REST API", "MQTT", "Edge gateway", "Zigbee"] }
  - { group: "Devices", items: ["Smart plugs", "IR controllers", "Temperature sensors", "Wall switches"] }
  - { group: "AI prototype", items: ["Reinforcement learning", "Peak detection", "Temperature thresholds"] }
---

## Problem

- **Many devices, one place.** Building operators need plugs, air conditioners, sensors and switches in a single app.
- **Old app.** The earlier version was hard to extend, so the company needed a new one for iOS and Android.

## What I built

- **Energy monitoring.** A live power gauge, daily, monthly and yearly use, savings and carbon figures, plus chart reports.
- **Remote control.** Smart plugs, IR-controlled air conditioners and switches, one by one or as a group.
- **Schedules.** On/off and temperature schedules per device group, with holidays excluded.
- **Accounts and sites.** Login, sign-up, sites, user management and settings.
- **Feature-based code.** Data, state and screens separated per feature, with Riverpod for state.
- **AI temperature control.** A reinforcement-learning prototype that detects temperature peaks from live sensor data.
- **Technical documents.** A comparison of native and Flutter development, data-flow diagrams and the ERD.
