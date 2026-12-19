---
title: "MOAEXFO / LEONI web console"
summary: "Browser replacement for a legacy Java lab GUI, bridged to existing gateways."
meta: "In progress"
order: 2
stack: "React, Vite, Python, GitLab CI"
group: "work"
---

> Case study only — no proprietary gateway source or lab network details.

## Problem

Optical labs control **EXFO MOA-3800** and **LEONI** family boxes (shutters, switches) through a **legacy desktop Java GUI** talking to **per-port Python gateway processes** on a shared lab server. The JAR is single-seat, dated, and hard to extend; the team wants **multi-user browser access** without rewriting the entire gateway fleet overnight.

## Constraints (coexistence)

| Rule | Rationale |
|------|-----------|
| Leave production gateway fleet untouched during early phases | Other engineers still use the Java GUI |
| New app on a separate URL / VM | Parallel rollout |
| Web UI may act as **TCP client** to existing gateway ports | Same as another JAR instance |
| **One equipment session per box** | Two gateways must not fight for the same instrument port |
| UI updates reflect **server responses only** | No optimistic toggles on channel state |

## Architecture — today (bridge phase)

![Bridge-phase architecture](/projects/nokia/moaexfo-bridge.svg)

- **Frontend** mirrors legacy layout: connect panel, multi-box tabs, channel tiles, traffic log drawer.
- **Bridge** relays line-delimited text protocol over WebSocket to legacy TCP ports (handshake, keepalive, connect/disconnect, equipment-specific commands).
- **Inventory-driven connect**: operator picks a test set from lab inventory metadata (host + port), not hard-coded endpoints.

## Equipment coverage (in progress)

| Family | Capabilities in web UI |
|--------|-------------------------|
| MOA-3800 | Wavelength query/set, attenuation, output state |
| LEONI shutter | Port mask read/toggle |
| LEONI switch variants | Type detection, position / cross-bar state from gateway responses |

## Architecture — target (later phases)

![Target consolidated-worker architecture](/projects/nokia/moaexfo-target.svg)

**Consolidate code, not blast radius:** shared **BoxGateway** library + **one worker per box** (systemd), config-driven YAML instead of hundreds of nearly identical server scripts—while matching today’s wire protocol for cutover.

## Engineering artifacts (private repo)

- Phased implementation plan (coexistence, parity checklist, deploy)  
- Protocol notes derived from behavior of legacy client/server (not copied source)  
- `.gitlab-ci.yml` health checks toward Linux VM deploy  

## Deferred (explicit backlog)

Multi-user lock UI, tab save/load, log export, full backend consolidation, production cutover from legacy gateways.

## Design decisions

- **Strangler pattern:** bridge to old TCP protocol instead of big-bang rewrite  
- **Why WebSocket in the browser** but **line protocol** on the wire  
- Fault isolation: one worker per box vs monolith  
- Lab safety: coexistence rules as product requirements
