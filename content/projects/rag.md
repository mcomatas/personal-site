---
title: "SilverArrow — local RAG"
summary: "On-device retrieval-augmented search over confidential optical documentation."
meta: "Deployed"
order: 3
stack: "Python, MLX, ChromaDB, React"
group: "work"
---

> Case study only. Proprietary manuals and indexes are **not** included. No Nokia document titles or internal ticket formats in this doc.

## Problem

Verification and system engineers work from **large PDF/DOCX corpora** (hardware descriptions, limits, CLI references). Cloud LLMs are a poor fit: content is **confidential**, answers must be **grounded**, and some workflows need **citations** (document, section, page)—not paraphrases.

**SilverArrow** (working name) is an **on-device** pipeline: ingest → chunk → embed → retrieve → generate, with multiple surfaces sharing one retrieval core.

## Design goals

| Goal | Approach |
|------|----------|
| Data stays on machine | Local embeddings + local LLM (Apple MLX) |
| Trustworthy answers | Retrieve-first prompts; citations in output |
| Iterative quality | Eval harness for retrieval and generation metrics |
| Multiple surfaces | CLI, WebSocket chat UI, batch workflows |

## Pipeline

![Local RAG pipeline](/projects/nokia/rag-pipeline.svg)

### Ingest & chunking

- **v1:** Fixed word windows with overlap (simple baseline).
- **v2:** Structure-aware chunking: heading detection, sentence boundaries, table/list preservation, token budget under embedding model limits (instruction prefix counts toward context).
- **Metadata per chunk:** document id, section path, page, content hash—so answers can point back to source blocks.

### Embeddings & retrieval

- Same **instruction-style prefix** at index and query time (mismatch here silently hurts recall).
- Persistent vector database with **cosine** similarity; named collections per corpus.
- Configurable **top-k**; tradeoff between context size and noise in the prompt.

### Generation

- Local **instruct** model via MLX; separate prompt templates for **interactive Q&A** vs **structured batch output**.
- Chat: short answers with explicit “use only context” guardrails.
- Batch paths: schema-constrained JSON with repair passes for malformed model output (production reality for smaller local models).

### Surfaces

| Surface | Purpose |
|---------|---------|
| CLI | Pick corpus, ask questions, print citations |
| React + Vite UI | WebSocket chat with sources / audit metadata |
| Orchestrator | Index rebuild, collection switch, batch jobs |

### Quality

Benchmark suite combining **retrieval** metrics (e.g. MRR, nDCG) and **generation** faithfulness checks so chunk size, k, and prompt changes are A/B tested—not eyeballed.

## What is intentionally not public

- Document files, vector DB snapshots, model weights paths on lab hardware  
- Prompts tied to internal test-management schemas  
- Any automation that writes to internal issue trackers  

## Hardware note

Runs on a **dedicated Mac Mini** (Apple Silicon) so inference and storage stay local to the lab/VLAN policy. Tradeoff: 7B-class model quality and load time vs cloud APIs—acceptable for search-assist and drafting, with human review on outputs.

## Design decisions

- Why **chunking is a retrieval feature**, not preprocessing trivia  
- Prefix/token budget interaction with embedding models  
- When you’d add **reranking** or hybrid search without leaving air-gap  
- Citations and audit logs as compliance design, not chat UX polish
