# WalletGuardian

An AI-native MCP (Model Context Protocol) server that automates expense report review for small and mid-sized businesses — categorizing expenses, checking them against company policy, and flagging missing receipts, all through tools an LLM can call directly.

Built with [NitroStack](https://nitrostack.ai), a TypeScript framework for building production-ready MCP servers.

## Problem

Manually reviewing expense reports is slow and repetitive: someone has to check the category, compare it against policy limits, and confirm a receipt is attached — for every single line item. WalletGuardian turns that review process into a set of MCP tools an AI assistant can call, so expense checks happen instantly instead of sitting in someone's inbox.

## What It Does

WalletGuardian exposes three MCP tools to any compatible AI client:

| Tool | What it does |
|---|---|
| `categorize_expense` | Automatically classifies an expense (Travel & Transport, Meals & Entertainment, IT & Software, or Miscellaneous) based on the merchant name and description. |
| `evaluate_policy` | Checks a categorized expense against company policy limits (e.g., meals capped at $100, travel over $1,500 needs pre-approval) and flags violations. |
| `verify_receipts` | Confirms whether a receipt is attached for any expense over $25, and explains what's missing if not. |

Together, these let an AI assistant walk through a full expense claim — categorize it, check it against policy, confirm documentation — and return a clear pass/fail with an explanation.

## Tech Stack

- **[NitroStack](https://nitrostack.ai)** — TypeScript MCP framework (decorators, DI, modules)
- **TypeScript** — full type safety from schema to runtime
- **Zod** — input validation for every tool
- **Node.js 20.18.1+**

## Project Structure

```
walletguardian/
├── src/
│   ├── index.ts                          # Application entry point
│   ├── app.module.ts                     # Root module configuration
│   └── modules/
│       └── walletguardian/
│           ├── walletguardian.module.ts  # Feature module
│           └── walletguardian.tools.ts   # The three MCP tools
├── tsconfig.json
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 20.18.1 or higher
- npm 9+

### Installation

```bash
npm install
```

### Run the server

```bash
npm run dev
```

This starts the MCP server (STDIO transport) and the widget dev server. You'll see a confirmation banner in the terminal once it's ready.

### Testing the tools

Open [NitroStudio](https://nitrostack.ai/studio) and point it at your project folder to inspect and call each tool interactively, or connect any MCP-compatible AI client (Claude Desktop, etc.) to the running server.

## Example

**Input to `categorize_expense`:**
```json
{ "merchant": "Delta Airlines", "description": "Flight to NYC", "amount": 450 }
```

**Output:**
```json
{ "status": "success", "category": "Travel & Transport", "merchant": "Delta Airlines", "amount": 450 }
```

**That result fed into `evaluate_policy`:**
```json
{ "category": "Travel & Transport", "amount": 450 }
```

**Output:**
```json
{ "policy_check": "PASSED", "flagged": false, "explanation": "Expense falls within standard company policy limits." }
```

## Roadmap / Future Improvements

- Persist expense history and flagged items to a database
- Add a `resources` module to expose company policy documents to the AI directly
- Support multi-currency expenses
- Add an approval workflow tool for managers

## Deployment

Built and deployable via NitroStack CLI and NitroCloud — see [NitroStack docs](https://docs.nitrostack.ai) for deployment options (GitHub-connected auto-deploy or direct code package upload).

## License

MIT
