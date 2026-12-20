---
title: "Telescent patch console"
summary: "Graph-first web console for remote optical patching on a Telescent G5 NTM."
meta: "Active"
order: 1
stack: "React, TypeScript, Vite, Tailwind, React Flow, Zustand"
group: "work"
---

> Case study only — implementation is in a private repository. Telescent and NTM are trademarks of their respective owners.

## Problem

**Telescent G4/G5 NTM** (Network Topology Manager) is an automated optical cross-connect: fiber from network elements is homed to fixed front-panel ports on the Telescent. Changing a route means updating **internal patch mappings** on the NTM (`connect` / disconnect), not unplugging NE cables.

Lab and operations staff need to **design topology visually**, validate domain rules, diff against live NTM state, and apply changes through the **documented REST API**—with **queue-backed** operations because patches are not instantaneous.

## Constraints

- REST contract follows vendor documentation (e.g. API v25.7): ports, cross-connects, auth, async **queue** states (`QUEUED` → `EXECUTING` → `FINISHED` / `ERROR`).
- Browser calls may require **HTTPS proxy / CORS** in dev; all HTTP details stay behind one **API client module**.
- **NE management IPs** are inventory metadata for operators—they are **not** parameters to `connect` (only Telescent `portSpec` values are).
- Early development uses **mock NTM data** when hardware is unavailable; same UI path as live.

## Architecture

![Three-layer Telescent patch console architecture](/projects/nokia/telescent-architecture.svg)

### Three layers

1. **Presentation** — Nodes represent NE instances (e.g. ILA shelves); handles are physical interfaces; edges are intended fiber continuity.
2. **Domain** — Enforce degree limits, port-type compatibility, and product-specific rules (e.g. ILA rail chaining, OMD placement on L1).
3. **Patch plan** — Refresh actual state from `GET /port`, diff desired duplex pairs, emit ordered connect/disconnect operations, poll queue until completion, surface drift if the NTM changes out-of-band.

## Inventory model

Network elements map **stable internal handle IDs** to Telescent **portSpec** (port number or alias). Example shape (illustrative, not production data):

```json
{
  "networkElements": {
    "G4ILA4SM-1": {
      "type": "G4ILA4SM",
      "handles": {
        "r1_l1_in":  { "label": "R1 L1 In",  "portSpec": 101 },
        "r1_l1_out": { "label": "R1 L1 Out", "portSpec": 102 }
      }
    }
  }
}
```

## UI layout (MVP)

- Left rail: NE palette / inventory  
- Center: topology canvas (zoom, pan, selection)  
- Right drawer: inspector, apply / confirm, queue status  
- Bottom strip: connection health, sync, errors  

## Out of scope (v1)

Minimap, dry-run mode, multi-NTM orchestration—documented explicitly to keep MVP shippable.

## Design decisions

- Why **desired vs actual** state matters for robotic patch panels  
- Ordering policy for connect-first vs disconnect-first under partial failure  
- How **queue polling** shapes UX (no synchronous “click = done”)  
- Mock-first development against a stable API surface
