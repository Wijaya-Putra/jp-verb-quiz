---
status: superseded
---

# Scripted Scenes instead of LLM conversation

> Superseded: Scenes are removed. The site focuses on drills: Conjugation, the Meaning Quiz, Particle Questions and JLPT Drills. Review and the Progress page are removed for the same reason.

The conversation mode uses Scenes: short dialogues that a person writes, where each turn asks for a target Word in a target Form. The app checks only that the reply contains the target Word in the target Form, with the conjugation engine, and does not judge the rest of the reply. An LLM could judge free replies, but a static site cannot keep an API key secret (see ADR 0001 and ADR 0004), and a bring-your-own-key design is risky and excludes most learners.

## Considered Options

- LLM through a serverless function: rejected for cost, abuse risk and the need for a server.
- Learner pastes their own LLM API key: rejected for key-handling risk; most learners do not have a key.
