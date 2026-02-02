# Antigravity Skills 🚀

A comprehensive collection of specialized **Skills** for the Antigravity AI Agent. This repository serves as a modular brain for the agent, enabling it to perform complex tasks ranging from social media content creation to advanced code reviews and security audits.

## 🧠 Architecture

The Antigravity system uses a file-based skill architecture. When the agent needs to perform a specific task, it loads the relevant "Skill" context from the `.agent/skills` directory.

```mermaid
graph TD
    User[User Request] --> Agent[Antigravity Agent]
    Agent -->|Analyzes Intent| Router{Skill Router}
    
    subgraph "Skill System (.agent/skills)"
        Router -->|Social Media| Tweet[writing-tweets]
        Router -->|DevOps| CodeRev[code-reviewer]
        Router -->|Security| SecAudit[security-auditor]
        Router -->|General| More[600+ Other Skills...]
        
        Tweet -->|Reads| TweetInstr[SKILL.md]
        CodeRev -->|Reads| RevInstr[SKILL.md]
    end
    
    TweetInstr -->|Execute| Action[Draft Content / Research]
    RevInstr -->|Execute| Action2[Analyze Code / Report]
    
    Action --> Result[Final Output]
    Action2 --> Result
```

## 📂 Repository Structure

```text
AntiGravitySkills/
├── .agent/
│   └── skills/                  # The brain containing all capability modules
│       ├── writing-tweets/      # Example: Viral tweet generator
│       │   └── SKILL.md         # Instructions & Workflow for the skill
│       ├── requesting-code-review/
│       ├── security-auditor/
│       └── ... (600+ others)
├── antigravity-skill-creator.md # Guide for building new skills
└── README.md                    # This documentation
```

## ✨ Featured Skills

### 🐦 Social Media
- **writing-tweets**: Generates viral, high-engagement tweets using deep research and psychological hooks.

### 💻 Engineering
- **requesting-code-review**: Analyzes code against production standards (Security, Performance, Patterns).
- **systematic-debugging**: rigoros debugging workflows for complex issues.

### 🛡️ Security
- **security-auditor**: Comprehensive security scanning and reporting.
- **pentest-checklist**: Procedures for ethical hacking and vulnerability assessment.

## 🚀 How to Use

1.  **Import**: Ensure the `.agent/skills` directory is accessible to your Antigravity agent.
2.  **Trigger**: Use natural language to invoke a skill.
    *   *"Write a tweet about..."* -> Triggers `writing-tweets`
    *   *"Review this code..."* -> Triggers `code-reviewer`

## 🛠️ Creating New Skills

To create a new skill, refer to [antigravity-skill-creator.md](./antigravity-skill-creator.md).

**Standard Format (`SKILL.md`):**
```yaml
---
name: skill-name
description: When to use this skill
---
# Instructions
...
```
