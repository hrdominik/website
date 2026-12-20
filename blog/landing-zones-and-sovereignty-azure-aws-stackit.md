# Landing Zones and Cloud Sovereignty: Comparing Azure, AWS, and STACKIT in Practice

Almost every cloud transformation eventually hits the same two misunderstandings.

The first is architectural: teams deploy a Terraform repository, wire up a hub VNet or Transit Gateway, and declare their **Landing Zone** finished—without realizing that Azure, AWS, and STACKIT use the term *Landing Zone* for meaningfully different scopes and operating models.

The second is strategic: stakeholders ask for a *"sovereign cloud"* as if sovereignty were a binary checkbox. In reality, **sovereignty is not one thing**. Depending on whether your primary risk is regional data residency, cryptographic key control, operational independence, vendor lock-in, or extraterritorial legal exposure (such as the US CLOUD Act), the "best" cloud foundation changes completely.

In this post, I want to untangle the Landing Zone terminology across **Microsoft Azure**, **AWS**, and the European cloud provider **STACKIT**, compare the underlying delivery philosophies in practice, and show how each model trades off **architectural freedom, managed guardrails, and digital sovereignty**.

> [!NOTE] Core Takeaway
> A Landing Zone is not a Terraform module—it is the technical translation of your Cloud Operating Model. And digital sovereignty is not binary: Azure, AWS, and STACKIT each optimize for a different balance of ecosystem depth, managed governance, operational control, and legal independence.

## Clearing Up the Mental Model First

Before comparing providers, it helps to separate the abstraction layers that get routinely mixed together in cloud workshops.

| Layer | Core Question | Practical Analogy |
|---|---|---|
| **Cloud Adoption Framework (CAF)** | How does the organization adopt, govern, and operate cloud at scale? | The master urban development program |
| **Landing Zone Architecture** | How is the technical and organizational cloud foundation structured? | The zoning plan for the entire site |
| **Platform Landing Zone** | Where do shared services (IAM, networking, security, logging, DNS) live? | Roads, power grid, and central perimeter security |
| **Application / Workload Landing Zone** | What isolated, pre-governed boundary does a workload team receive? | A serviced plot ready for construction |
| **Sovereign Landing Zone / Partition** | Which extra residency, cryptographic, operational, or legal controls apply? | High-security zoning with strict legal and physical rules |
| **Accelerator / IaC Modules** | How do we deploy and repeat this foundation reliably? | The construction machinery and standardized blueprints |
| **Vending** | How do we issue the next standardized workload boundary automatically? | Automated plot allocation via GitOps / PR workflow |
| **Well-Architected Framework (WAF)** | Is a specific workload resilient, secure, cost-effective, and operable? | Building code inspection for the finished house |

Two rules save months of rework in enterprise projects:
1. **An IaC repository is not a Landing Zone.** Writing Terraform for a network or an account only creates infrastructure; without clear ownership, IAM boundaries, logging, policy guardrails, and workload vending, it is not a cloud foundation.
2. **A Landing Zone does not make a workload Well-Architected.** A rock-solid Platform Landing Zone cannot rescue a poorly designed application—and a textbook Well-Architected workload still fails an audit if it runs inside an ungoverned subscription or account.

## How the Terminology Differs Across Providers

Copying mental models 1:1 from one cloud provider to another is one of the fastest ways to create broken multi-cloud diagrams.

| Concept | Microsoft Azure | AWS | STACKIT |
|---|---|---|---|
| **Organizational Root** | Entra Tenant | AWS Organization | STACKIT Organization |
| **Hierarchy** | Management Groups → Subscriptions → Resource Groups | Organizational Units (OUs) → Accounts | Folders → Projects |
| **Central Foundation** | **Platform Landing Zone** | **AWS Landing Zone** (usually via Control Tower) | **Platform Landing Zone** |
| **Workload Boundary** | **Application Landing Zone** (often 1 workload across Dev/Test/Prod subscriptions) | **Workload Account(s)** (strict account isolation) | **Application Landing Zone Project** (1 project per workload & environment) |
| **Primary Guardrails** | Azure Policy + RBAC | Service Control Policies (SCPs) + Control Tower Controls + IAM | Resource Manager + RBAC + OpenTofu/Terraform baselines |
| **Workload Vending** | Subscription Vending (`avm-ptn-alz-sub-vending`) | Account Factory / AFT | OpenTofu provisioning of Application LZ Projects |
| **Adoption & Quality Frameworks** | Azure CAF & Azure WAF | AWS CAF & AWS WAF | STACKIT Cloud Framework (`framework.stackit.cloud`) |

Notice the crucial structural difference:
- **Azure** explicitly splits **Platform Landing Zone** (shared foundation) and **Application Landing Zones** (workload boundaries).
- **AWS** uses **Landing Zone** to describe the *entire* governed multi-account foundation; an individual AWS Account is closer to an Azure Subscription inside an Application Landing Zone than to an entire Landing Zone.
- **STACKIT** follows Azure's explicit two-layer naming (**Platform LZ** + **Application LZ**), but scopes each Application LZ to a single isolated **Project** per workload and environment (e.g. `data-dev`, `data-prod`).

## 1. Microsoft Azure: Architecture-First, Modular, and Policy-Driven

Microsoft's philosophy is **architecture-first and modular**. Rather than handing you an opaque managed control plane for your entire foundation, Azure expects you to work through the Cloud Adoption Framework (CAF) design areas, define your Management Group and Subscription topology, and deploy it as modular Infrastructure as Code.

![Azure Landing Zone delivery flow: ALZ Design, IaC Accelerator bootstrapping CI/CD pipelines, Azure Verified Modules with Terraform or Bicep, and Platform Landing Zone rollout](../assets/img/blog/lz-azure-flow.png)

### The 2026 Shift: From Monolith to AVM
If you still see blog posts recommending the classic monolithic `terraform-azurerm-caf-enterprise-scale` module, treat them as legacy. That module was deprecated and archived in September 2026 because massive monolithic Terraform states slowed enterprise pipelines and coupled unrelated blast radii.

The modern Azure path runs through the **ALZ IaC Accelerator** (bootstrapping CI/CD pipelines, remote state, and OIDC workload identities in GitHub or Azure DevOps) combined with **Azure Verified Modules (AVM)**—specifically pattern modules like `avm-ptn-alz`, backed by the `alz` data provider and `azapi` for direct ARM API execution.

### Platform LZ vs. Sovereign Landing Zone (SLZ)
Where Azure's architecture shines is how cleanly its **Sovereign Landing Zone (`platform/slz`)** extends the standard **Azure Landing Zone (`platform/alz`)**. It is not a completely separate universe—it layers stricter sovereignty guardrails directly onto the same baseline:

| Dimension | Standard ALZ (`platform/alz`) | Sovereign Landing Zone (`platform/slz`) |
|---|---|---|
| **Management Groups** | Platform, Corp, Online, Sandbox | Adds `Public`, `Confidential Corp`, and `Confidential Online` |
| **Policies & Initiatives** | 149 Policy Definitions, 44 Initiatives, 80 Assignments | Same baseline + **7 additional sovereignty assignments** (87 total) |
| **Level 1 — Data Residency** | General location governance | `Enforce-Sov-L1-Regions` strict regional allowlist |
| **Level 2 — Encryption** | General encryption guardrails | `Enforce-Sov-L2-CMKM` (Managed HSM), `Enforce-Sov-L2-CMKP` (Key Vault Premium), `Enforce-Sov-L2-HTTPS`, `Enforce-Sov-L2-TLS` |
| **Level 3 — Encryption in Use** | Standard compute guardrails | `Enforce-Sov-L3-Conf` enforcing Confidential Computing VM SKUs |
| **Network Isolation** | NSGs, Private Endpoints, Public IP restrictions | Adds `Deny-L3-IP-Routing` and stricter public workload isolation |

### Freedom vs. Safety in Azure
- **What you gain:** Exceptional modularity, deep Policy-as-Code enforcement, Confidential Computing guardrails, fast Terraform/Bicep pipelines (typically minutes), and seamless integration with Microsoft Entra ID and Microsoft 365.
- **Where the boundaries lie:** High conceptual complexity across overlapping Microsoft repositories, full platform-team responsibility for operating the IaC lifecycle, and—critically for sovereignty—Microsoft remains a US-headquartered corporation. Even with the EU Data Boundary, CMK/Managed HSM, and Confidential Computing, extraterritorial US jurisdiction (CLOUD Act) is mitigated technically and contractually rather than eliminated legally.

## 2. AWS: Managed-Service-First and Strong Account Isolation

AWS approaches Landing Zones from the opposite direction: **managed governance first**.

![AWS Landing Zone delivery flow: AWS Organizations, Control Tower as managed foundation, optional Landing Zone Accelerator for Transit Gateway and compliance, and Account Factory with AFT for Terraform](../assets/img/blog/lz-aws-flow.png)

### Control Tower, LZA, and Account Factory
The standard AWS baseline starts with **AWS Organizations** and **AWS Control Tower**, a continuously operated AWS managed service that establishes your multi-account foundation, centralized logging, and Service Control Policies (SCPs).

For heavily regulated environments requiring complex networking (Transit Gateway, IPAM, centralized Network Firewall inspection) and strict compliance baselines, AWS layers the **Landing Zone Accelerator on AWS (LZA)** on top. Instead of writing raw infrastructure code, platform teams define YAML configuration files (`network-config.yaml`, `security-config.yaml`, `organization-config.yaml`), which the LZA engine synthesizes via AWS CDK into CloudFormation stacks. New workload accounts are then vended via **Account Factory** or **Account Factory for Terraform (AFT)**—strictly stopping at the prepared account boundary, not workload deployment.

### The AWS Sovereignty Model: `aws-eusc`
Rather than relying purely on policy overlays inside commercial regions, AWS launched the **AWS European Sovereign Cloud (`aws-eusc`)**, starting in Brandenburg, Germany.

Architecturally, it goes remarkably far for a US hyperscaler:
- Physically and logically separate AWS partition (`aws-eusc`) with **independent control planes**, separate IAM, and independent billing.
- Operated exclusively by **EU-resident personnel** under a dedicated European entity.
- Dedicated Landing Zone Accelerator configurations tailored to the isolated partition.

### Freedom vs. Safety in AWS
- **What you gain:** Hard multi-account blast-radius isolation, a managed governance baseline out of the box (Control Tower), powerful preventive SCPs, and—in `aws-eusc`—unprecedented operational and control-plane isolation within a hyperscaler ecosystem.
- **Where the boundaries lie:** Higher abstraction and lock-in. LZA pipelines regularly run 40 to 90 minutes even for minor changes, carry noticeable baseline monthly costs for centralized security/logging services, and punish out-of-band console edits severely. In `aws-eusc`, you also accept a smaller service catalog than commercial AWS regions, separate CI/CD/identity plumbing, and a roughly 15% price premium—while legal scholars still debate residual parent-company exposure under US law.

## 3. STACKIT: OpenTofu Reference Architecture and Native European Sovereignty

**STACKIT** (the cloud brand of Germany's Schwarz Group) takes a third path that feels refreshingly transparent to DevOps engineers—and starkly different in its operational trade-offs.

![STACKIT Landing Zone delivery flow: cloning the OpenTofu/Terraform reference repository, customizing the code directly, deploying the Platform Landing Zone for Management and Connectivity, and creating isolated Application LZ Projects](../assets/img/blog/lz-stackit-flow.png)

### The Two-Layer OpenTofu Model
The open-source [STACKIT Landing Zone Accelerator](https://github.com/stackitcloud/stackit-landing-zone) implements an explicit two-layer model built natively on **OpenTofu / Terraform**:

- **Platform Landing Zone:** A **Management Project** (automation, remote state in S3-compatible object storage, service accounts, secrets, observability), a **Connectivity Project** (Network Area, routing, DNS, VPN, optional firewall), and an optional **DevOps Project**.
- **Application Landing Zones:** Isolated **STACKIT Projects** provisioned per workload and environment, pre-wired with networking, RBAC, Secrets Manager, Object Storage, DNS, and workload service accounts.

Instead of forcing one monolithic enterprise network on every customer, STACKIT ships three clean network flavors:

| Flavor | Target Use Case | Operational Reality |
|---|---|---|
| **Standalone** | Isolated or internet-facing workloads without shared private networking | Minimal complexity; ideal starting point for small setups |
| **Hub-Spoke** | Shared private Network Area, central DNS, private east-west communication | Clean private foundation without firewall appliance overhead |
| **Hub-Spoke + Firewall** | Central egress/traffic inspection using OPNsense | Requires explicit Day-2 engineering (HA, hardening, bootstrap lock-down, patching) |

### Closing the Framework Gap—With Honest Engineering Caveats
Historically, STACKIT's biggest gap compared to Microsoft and AWS was the absence of an overarching adoption and architecture framework. That has changed noticeably with the **STACKIT Cloud Framework** ([framework.stackit.cloud](https://framework.stackit.cloud/)), which now structures cloud adoption, migration playbooks, and seven Well-Architected quality pillars—explicitly elevating **Sovereignty and Compliance** to a first-class architectural pillar alongside Security, Reliability, Operational Excellence, Performance, Cost, and Sustainability.

Still, as a platform architect, you must understand **what the STACKIT Landing Zone Accelerator actually is**—and what it is not:
- **It is a reference repository you clone and own**, not a managed service like Control Tower and not a versioned vendor module catalog like Azure AVM. STACKIT explicitly states that its internal modules are meant to be forked and adapted, meaning **you own upgrades and lifecycle maintenance**.
- **State scaling is your job:** The default single-root state works smoothly for smaller environments, but beyond roughly ten Landing Zones, API limits and plan sizes require splitting state and orchestration deliberately.
- **Self-managed security components need real Day-2 design:** In the `Hub-Spoke + Firewall` flavor, OPNsense acts as the default route for corporate workloads. A single instance without HA is a central single point of failure, and its initial bootstrap window requires explicit hardening—something you should capture in a formal Architecture Decision Record rather than blindly clicking `apply`.

### Freedom vs. Safety in STACKIT
- **What you gain:** Full legal sovereignty (German/EU parent entity, immune to US CLOUD Act, German/Austrian data centers, BSI C5 Type 2), transparent OpenTofu code with zero proprietary CDK/Control-Tower lock-in, fast pipelines, and predictable pricing.
- **Where the boundaries lie:** Higher platform-team self-responsibility. You trade hyperscaler-managed convenience and global service breadth (hundreds of niche PaaS/AI services) for direct ownership, open standards, and unambiguous European jurisdiction.

## Sovereignty Is Not Binary: Four Dimensions That Actually Matter

In client steering committees, debates stall because one person says *"sovereignty"* meaning *"data stays in Frankfurt"* while another means *"no US court can compel access to our infrastructure."*

To make a defensible architecture decision, break sovereignty down into four concrete dimensions:

| Sovereignty Dimension | Core Question | Azure (ALZ / SLZ) | AWS (CT / LZA / `aws-eusc`) | STACKIT (LZ + Framework) |
|---|---|---|---|---|
| **1. Data Residency** | Does data stay physically within Germany / EU? | High (EU Data Boundary + SLZ L1 region lock) | High (EU regions / `aws-eusc` Germany) | Native (DE / AT data centers by default) |
| **2. Technical & Cryptographic Control** | Can we control keys, encryption in use, and code? | Very high (CMK, Managed HSM, Confidential Computing) | High (KMS/CloudHSM, Nitro Enclaves) | High (open standards, full IaC code ownership) |
| **3. Operational Sovereignty** | Who operates the control plane and support? | EU boundary with global escalation paths | Very high in `aws-eusc` (EU-resident ops & isolated control plane) | Native (100% European operations & governance) |
| **4. Legal & Strategic Independence** | Free from third-country jurisdiction & deep vendor lock-in? | Constrained (US parent / CLOUD Act; deep Entra/M365 ties) | Constrained (US parent nexus debated; CDK/AWS API ties) | **Highest** (EU/German parent, no US nexus, OpenTofu/K8s) |

Look closely at that table. **No single platform wins every column.**

- If you need **Confidential Computing** and tight **Microsoft Entra / M365 governance**, Azure SLZ gives you technical controls that smaller European providers cannot match at the same service depth today.
- If you are deeply invested in **AWS-native workloads** and need **physically isolated control planes operated solely by EU personnel**, `aws-eusc` gives you operational separation without rewriting your entire application estate.
- If you operate in the **public sector, critical infrastructure (KRITIS), healthcare, or regulated DACH enterprises** where **legal immunity from extra-European jurisdiction and minimal vendor lock-in** are hard non-negotiables, STACKIT is the cleanest architectural fit.

> [!TIP] The Pragmatic Multi-Cloud Reality
> The mature answer in European enterprises is rarely "all-in on one cloud." Many organizations run collaboration and global business workloads on **Azure or AWS** with strict technical guardrails, while placing highly sensitive, legally constrained, or KRITIS workloads on **STACKIT**—governed by one consistent, provider-agnostic operating model and OIDC-based GitOps delivery (never static long-lived pipeline secrets).

## Practical Decision Matrix: Which Foundation Fits Which Requirement?

Instead of starting with a vendor pitch, start from your primary constraint:

| Organizational Profile & Primary Constraint | Recommended Path | Key Trade-Off to Manage |
|---|---|---|
| **Enterprise anchored in M365 / Entra ID** needing strong technical guardrails, CMK, and Confidential Computing | **Azure ALZ / SLZ** via ALZ IaC Accelerator + AVM | Manage IaC/conceptual complexity; document contractual/technical mitigation for US parent jurisdiction |
| **AWS-native engineering organization** needing strict multi-account isolation and EU-operated control planes | **AWS Control Tower (+ LZA)**; evaluate **`aws-eusc`** for sensitive partitions | Account for LZA pipeline latency/baseline cost and `aws-eusc` service subset & ~15% price premium |
| **Public sector, KRITIS, or DACH organization** with non-negotiable legal sovereignty and exit-readiness | **STACKIT Landing Zone Accelerator** (OpenTofu) + **STACKIT Cloud Framework** | Budget real platform-engineering capacity for forked module lifecycle, state splitting, and HA firewall operations |
| **Small team, low regulatory load** (2–5 workloads) | **Minimal foundation**: small Azure AVM setup, plain AWS Control Tower (skip LZA), or STACKIT **Standalone** flavor | Do not over-engineer hub-spoke firewalls or heavy accelerators before the operating model justifies them |

## Conclusion: Design the Operating Model Before Picking the Accelerator

Landing Zones are often sold as quick-start buttons. In reality, deploying an accelerator before clarifying your operating model only automates confusion faster.

Azure gives you **modular architectural precision** backed by mature Policy-as-Code. AWS gives you **managed multi-account guardrails** and an isolated sovereign partition option. STACKIT gives you **unambiguous European legal sovereignty and full OpenTofu transparency**—in exchange for owning more of the platform engineering yourself.

Sovereignty is never a one-size-fits-all label. Define which freedoms you need, which risks you must eliminate legally versus technically, and how much platform ownership your team can realistically sustain. Once those four answers are on the table, choosing the right Landing Zone architecture stops being a religious debate—and becomes straightforward engineering.

## Further Reading

- Microsoft Learn: [Azure Landing Zones Architecture](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/) & [Azure Sovereign Landing Zone Overview](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/public/overview-sovereign-landing-zone)
- Azure Verified Modules: [AVM Documentation](https://azure.github.io/Azure-Verified-Modules/) & [ALZ IaC Accelerator](https://azure.github.io/Azure-Landing-Zones/accelerator/)
- AWS Documentation: [AWS Control Tower & Landing Zone Accelerator](https://docs.aws.amazon.com/controltower/latest/userguide/about-lza.html) & [Account Factory for Terraform (AFT)](https://docs.aws.amazon.com/controltower/latest/userguide/aft-overview.html)
- STACKIT: [STACKIT Landing Zone Accelerator (GitHub)](https://github.com/stackitcloud/stackit-landing-zone) & [STACKIT Cloud Framework](https://framework.stackit.cloud/)
