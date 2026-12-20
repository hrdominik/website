# Stop Wrapping Every REST API in MCP: Pragmatic Integration Beats Protocol Hype

Over the last year, the AI ecosystem has developed a predictable reflex: if a system needs to talk to an LLM, wrap it in an MCP server.

SaaS vendors announce MCP support in press releases. Platform teams point auto-generators at existing OpenAPI specifications to turn 60 REST endpoints into 60 MCP tools. Developers install half a dozen local MCP servers just so a coding agent can query GitHub, read tickets, or inspect a cloud subscription—things that already have clean REST APIs and mature CLIs.

Ralf Richter recently captured this tension well in his article [*Ist MCP obsolete? Nein – aber der universelle Einsatz ist es*](https://somewhatelse.de/artikel/mcp-ist-nicht-obsolet-aber-der-reflex-alles-uber-mcp-zu-losen/) on `somewhat[else]`. His core point is right: the Model Context Protocol (MCP) is not dead, but the reflex to push every AI integration through MCP as a universal runtime layer is.

From a Cloud and Platform Engineering perspective, I would push the criticism even further: **a huge portion of the current MCP wave is more hype than architectural necessity.**

When a system already exposes a structured, well-documented interface—like a REST API or a battle-tested CLI—wrapping it 1:1 in another protocol does not magically make an agent smarter. In practice, it often adds token overhead, weakens reliability, duplicates governance, and introduces another moving part nobody wants to operate.

> [!NOTE] Core Thesis
> Standardized plumbing only pays off when you actually have a standardization problem. If you already have a clean REST API, an OpenAPI spec, or a reliable CLI, slapping a thin MCP wrapper on top is rarely good architecture—it is hype-driven indirection.

## First, Separate the Protocols: MCP Is Not Agent-to-Agent

Part of the hype comes from lumping completely different integration problems under one label. Before deciding whether MCP makes sense, we need to separate four distinct layers of the stack.

| Layer | Primary Consumer | What It Solves | Typical Examples |
|---|---|---|---|
| **REST API + OpenAPI** | Deterministic code, services, scripts | System-to-system data contracts, CRUD, mature auth & gateways | Internal APIs, Azure ARM, GitHub REST, Jira API |
| **CLI + Concise Instructions** | Developers and coding/ops agents with shell access | Fast, terse command execution with zero upfront schema tax | `git`, `gh`, `az`, `kubectl`, `terraform`, `curl` |
| **MCP (Model Context Protocol)** | LLM host/client connecting to external tools & context | Standardized Agent-to-Tool / Agent-to-Context discovery across hosts | Desktop chat clients, IDE assistants without custom plugins |
| **A2A (Agent2Agent)** | Independent autonomous AI agents | Native Agent-to-Agent task delegation, async state, peer handoffs | Cross-boundary multi-agent collaboration (Linux Foundation A2A) |

This distinction matters because people routinely conflate **Agent-to-Agent** communication with **Agent-to-Tool** access.

If two autonomous agents need to discover each other's capabilities, delegate long-running tasks, and exchange asynchronous status updates across organizational boundaries, a dedicated agent protocol such as **A2A** makes genuine architectural sense.

MCP solves a different—and much narrower—problem: standardizing how an LLM host (like Claude Desktop, VS Code, or an internal chat portal) discovers and invokes external tools and context sources via JSON-RPC. It does **not** replace REST APIs for system integration, and it does **not** magically eliminate the complexity of calling backend services.

## Why the 1:1 REST-to-MCP Wrapper Is an Anti-Pattern

The most common MCP implementation I see in the wild is also the worst: taking an existing REST API and exposing every endpoint—manually or via an `openapi-to-mcp` generator—as a separate MCP tool.

It looks great in a conference demo. In real engineering delivery, it fails in four predictable ways.

### 1. The Upfront Context Tax

Every time an agent connects to an MCP server, the host typically injects the full list of tool names, natural-language descriptions, and JSON parameter schemas into the model's context window—before the user types a single word.

Connect three to five typical enterprise MCP servers (for example GitHub, Jira, Confluence, and a cloud platform) and you can easily dump **30,000 to 60,000+ tokens** of tool definitions into every session.

That overhead is not just a billing issue:
- **Context starvation**: Less space remains for actual code, architecture docs, and reasoning.
- **Attention dilution**: Benchmarks and production telemetry consistently show that dozens of overlapping tool schemas degrade tool-selection accuracy and increase parameter hallucinations.
- **Latency**: Bigger prompts mean slower first-token response on every single turn.

### 2. Turning a Probabilistic Model into Middleware

REST APIs are intentionally designed to be atomic and composable. That is a strength for software developers, not for LLMs.

Consider a trivial workflow: *"Assign the open incident ticket for the staging database to Alex."*

Against a naive 1:1 REST-to-MCP wrapper, the LLM is forced to act as a systems integrator:
1. Call `list_users(query="Alex")` to resolve a user UUID.
2. Call `list_projects()` to find the project ID.
3. Call `search_tickets(project_id=..., status="open")` and pull a massive JSON payload back into the context window.
4. Parse the raw payload in-context and call `update_ticket(ticket_id=..., assignee_id=...)`.

Every step adds a model round-trip, burns tokens on intermediate JSON blobs, and risks a hallucinated ID or an unhelpful `422 Unprocessable Entity` error. Deterministic code handles joins, pagination, retries, and ID resolution in milliseconds for near-zero cost. Forcing an LLM to orchestrate raw CRUD endpoints over JSON-RPC is backwards.

### 3. Even the Protocol Vendors Are Routing Around Naive MCP

The strongest evidence that "wrap everything in MCP tools" does not scale comes directly from the vendors pushing the ecosystem forward:

- **Anthropic** had to introduce **Tool Search** (deferred, on-demand schema loading) and **Programmatic Tool Calling / Code Execution with MCP**—having the model write code to call tools and filter intermediate payloads inside a sandbox instead of stuffing everything through the context window.
- **Cloudflare** built **Code Mode** after realizing that exposing their 2,500+ API endpoints as individual MCP tools would require over **1.1 million tokens** just for definitions. By reducing the surface to a tiny search-and-execute interface running typed code in a sandbox, they collapsed that footprint to roughly 1,000 tokens.
- **Microsoft** splits the bottleneck similarly between an **MCP-CLI** for on-demand tool discovery and **Azure Container Apps Dynamic Sessions** for isolated code execution outside the model context.

Look at the architectural irony here: once MCP hits real-world API scale, the rescue pattern is to stop doing raw tool-by-tool JSON calls and let the agent **search docs, run CLI commands, or execute code against typed APIs**.

In other words, the industry spent a year building a new abstraction layer only to rediscover why APIs, SDKs, and CLIs worked so well in the first place.

### 4. Duplicate Operations and a Worse Security Surface

In regulated enterprise environments, every new protocol component carries operational and compliance weight.

Your existing REST APIs likely already sit behind an API Gateway or API Management layer with OAuth 2.0 / OIDC, scoped RBAC, rate limiting, mTLS, and centralized audit logs.

Drop an MCP server in front of them and you inherit a second operational layer—plus a set of AI-specific security risks that conventional API gateways were never built to catch:
- **Shadow MCP**: Developers pulling unvetted community MCP servers onto corporate laptops with broad local filesystem or shell access.
- **Over-privileged static credentials**: Many MCP servers still run on shared static API keys instead of per-user, least-privilege OAuth tokens, breaking user-level accountability.
- **Tool poisoning and indirect prompt injection**: Because LLMs treat tool descriptions and returned payloads as actionable context, compromised or mutable tool metadata ("rug pulls") and untrusted external data can turn an agent into a confused deputy.

To govern MCP safely at enterprise scale, organizations end up deploying *another* proxy—an MCP/AI Gateway with schema pinning, DLP, and tool-call auditing—right in front of the API Gateway they already maintain. That is a heavy price to pay when a direct API call or an existing CLI already respected the user's identity.

## REST API, CLI, or Script: What Beats MCP in Practice

As I wrote in [Stop Automating Everything with AI](./blog-post.html?slug=ai-automation-is-not-a-personality), using AI to *build* deterministic software is not the same as keeping AI in the *runtime* of a deterministic workflow. The same rule applies to integration.

### If the Workflow Is Repeatable: Call the REST API in Code

If you know the endpoints, inputs, and expected output format, do not deploy an MCP server. Use your coding assistant to read the OpenAPI spec and generate a clean, typed Python or TypeScript client with unit tests.

You get deterministic execution, zero token cost at runtime, standard CI/CD testing, and existing IAM governance.

### If You Run Coding or Ops Agents: Prefer Native CLIs

Frontier models have seen millions of examples of `git`, `gh`, `az`, `aws`, `kubectl`, `terraform`, and `curl` during pre-training. They do not need a 15,000-token JSON schema to figure out how to list pull requests or inspect a Kubernetes deployment.

Compare the two setups for a developer agent that already has a controlled terminal:

```bash
# Direct CLI: zero upfront schema tokens, reuses existing SSO/auth, pipeable & auditable
gh pr list --state open --json number,title,author --jq '.[] | "\(.number): \(.title)"'
```

Versus wiring up a GitHub MCP server:
- Loads dozens of tool schemas into every single conversation turn.
- Requires separate token configuration and server lifecycle management.
- Returns full JSON objects into the context window unless you build extra filtering on top.

In my own [local Second Brain setup](./blog-post.html?slug=secondbrain-obsidian-ai), I intentionally skipped vector databases and heavy MCP glue in favor of plain filesystem tools and deterministic scripts inside a locked-down Docker sandbox (`docker_network: false`). Fewer layers mean fewer things to break, zero schema drift, and full transparency into what actually ran.

## Where MCP Actually Earns Its Keep

Rejecting the MCP reflex does not mean MCP has zero value. It means treating it as a **targeted integration pattern**, not a universal default.

MCP genuinely earns its complexity in three concrete scenarios:

### 1. Cross-Host Distribution Without a Shell (The N×M Problem)
If you need to expose a capability to non-developers across multiple LLM hosts—Claude Desktop, ChatGPT, Microsoft Copilot, or an internal web portal—those environments do not give the model a local shell or arbitrary `curl` access. Building and maintaining one standardized connector instead of four vendor-specific plugins is a real win.

### 2. Coarse-Grained, Intent-Driven Facades Over Legacy Mess
A good MCP server is **never** a 1:1 mirror of a Swagger file. It is an intent-translation layer.

If an internal enterprise action requires five brittle calls across an aging ITSM tool, an identity directory, and an approval database, hiding that ugliness behind **one** policy-enforced MCP tool—say `request_environment_access(env, justification)`—makes sense. The server-side code handles ID lookups, RBAC enforcement, audit logging, and clear recovery messages, while the model only sees one clean business action.

### 3. Managed, Isolated Execution Boundaries
When a platform exposes a controlled runtime—such as an isolated code execution sandbox or a curated, read-only corporate knowledge source—through a managed, OAuth-scoped endpoint, MCP provides a clean, standardized contract between the host and that sandbox.

> [!TIP] The Intent Rule for MCP
> If your MCP server exposes 40 tools that mirror your REST endpoints, stop and delete it. Use the REST API or CLI directly. An MCP server only justifies its existence when it exposes a small number of high-level, policy-enforced **business intents**—or solves genuine multi-host distribution where no shell exists.

## A Pragmatic Decision Matrix

Instead of asking *"Which MCP server should we install?"*, start from the actual integration requirement:

| Integration Need | Better Default | Why |
|---|---|---|
| Deterministic backend sync or scheduled job | **Direct REST API + ordinary code** | Predictable, testable, cheap, zero LLM runtime drift |
| DevOps, cloud, or repo tasks in a coding agent | **Native CLI + short Markdown skill** | Zero upfront schema bloat, reuses existing auth, terse output |
| Multi-step filtering over a large enterprise API | **Sandboxed code / typed SDK against REST API** | Keeps raw intermediate payloads out of the context window |
| Shared business capability across multiple chat UIs (no shell) | **Curated, coarse-grained MCP server** | Solves N×M host integration with server-side policy & audit |
| Autonomous agents delegating async tasks to peer agents | **Agent-to-Agent protocol (e.g., A2A)** | Designed for stateful multi-agent coordination, not tool calls |

## Conclusion: Good Interfaces Beat Protocol Hype

Most organizations do not have an MCP shortage. They have an API hygiene, documentation, and identity-governance problem—and slapping a trendy JSON-RPC wrapper on top will not fix it.

A well-designed REST API with a clean OpenAPI specification, strict OAuth scopes, and a solid CLI is already AI-ready. Deterministic code can call it reliably. Coding agents can use it directly without sacrificing half their context window to tool definitions.

Use MCP where a standardized Agent-to-Tool contract across multiple hosts actually removes friction, and design it around coarse-grained business intent—not raw CRUD endpoints.

Everywhere else, skip the protocol hype and just use the structured interface you already built.

## Credits

- Ralf Richter (somewhat[else]): [Ist MCP obsolete? Nein – aber der universelle Einsatz ist es](https://somewhatelse.de/artikel/mcp-ist-nicht-obsolet-aber-der-reflex-alles-uber-mcp-zu-losen/)
- Jannik Reinhard: [AI Agent Tools: Skills, MCP, CLI & Computer Use](https://jannikreinhard.com/skills-mcp-cli-computer-use-mapping-the-ai-tooling-surface-in-2026/)
- Microsoft Learn: [Use MCP with Azure Container Apps Dynamic Sessions](https://learn.microsoft.com/en-us/azure/container-apps/sessions-tutorial-python-mcp)
