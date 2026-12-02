
# MrFixIt IT Solutions — AI Development Workflow

## 1. Purpose

This document defines how AI assistants collaborate during the design, development, testing and maintenance of the MrFixIt website.

All AI assistants must follow the approved project brief, requirements, architecture and documented decisions.

## 2. Project Source of Truth

The following sources take priority:

1. Approved project documentation.
2. Existing project code and configuration.
3. Documented architectural and design decisions.
4. Explicit instructions from the project owner.

AI-generated suggestions must not automatically override approved decisions.

The GitHub repository will be the authoritative project record.

## 3. AI Assistant Responsibilities

### ChatGPT — Project Architect and Technical Reviewer

Primary responsibilities:

- Project planning and coordination.
- Requirements gathering and documentation.
- Architecture and technical specifications.
- Feature breakdown and implementation instructions.
- Code review and debugging assistance.
- Testing strategies and acceptance criteria.
- Reviewing proposed changes against business requirements.

### Google Antigravity — Development and Implementation

Primary responsibilities:

- Assisting with implementation.
- Creating and editing approved project files.
- Building reusable components and website pages.
- Explaining implementation decisions.
- Identifying and resolving development errors.
- Running approved tests and development commands.

Antigravity must not make substantial architectural changes without approval.

### Claude — Independent Development Assistant

Primary responsibilities:

- Reviewing code and architecture.
- Suggesting implementation improvements.
- Helping debug complex problems.
- Reviewing accessibility, security and performance.
- Providing alternative technical approaches.

Use the free Claude interface unless a free, officially supported coding integration becomes available. Do not activate paid subscriptions or API billing.

## 4. Standard Development Workflow

Every substantial feature follows this process:

1. Define the feature and its purpose.
2. Document requirements and acceptance criteria.
3. Agree on the implementation approach.
4. Assign implementation to one AI assistant.
5. Review the resulting code independently.
6. Test the feature in the actual development environment.
7. Fix identified problems.
8. Approve and commit the completed work to Git.

## 5. Collaboration Rules

- Never allow multiple AI assistants to edit the same files simultaneously.
- Do not ask an assistant to implement an undocumented major feature.
- Read existing code before modifying it.
- Avoid unnecessary dependencies.
- Do not replace entire files when a smaller change is sufficient.
- Explain significant architectural decisions.
- Preserve existing functionality unless a change is explicitly approved.
- Do not assume AI-generated code is correct.
- Never commit untested changes.

## 6. Budget Rules

The project has a strict budget of KES 0.

- Use free tools, services and model access.
- Never purchase API credits.
- Never activate paid subscriptions.
- Never enable paid hosting or deployment features.
- Do not introduce services that require payment without explicit approval.
- If a feature cannot be implemented within the free budget, explain the limitation and propose an alternative.

## 7. Business Accuracy Rules

All AI assistants must respect the business identity and service boundaries documented in PROJECT_BRIEF.md.

In particular:

- MrFixIt does not physically repair hardware.
- MrFixIt provides network troubleshooting and configuration only (no Wi-Fi, internet, router/switch, structured cabling, LAN deployment, or fibre installation).
- MrFixIt has no physical office or public walk-in address; do not invent an address or imply walk-in availability.
- Do not invent qualifications, testimonials or business partnerships.
- Do not promise guaranteed data recovery or cybersecurity protection.
- Do not advertise 24/7 support.
- Keep the business separate from the owner's personal portfolio.

## 8. Security and Permissions

- Never expose API keys, passwords, tokens or other secrets.
- Never request unrestricted permissions unnecessarily.
- Obtain approval before destructive file operations.
- Obtain approval before installing additional dependencies.
- Review commands before executing them.
- Never access customer systems without explicit authorisation.
- Keep environment secrets out of Git.

## 9. Quality Standards

All delivered work should be:

- Responsive across mobile, tablet and desktop.
- Accessible and usable.
- Secure by design.
- Maintainable and appropriately documented.
- Consistent with the approved design system.
- Optimised for performance.
- Compatible with the static hosting architecture.

## 10. Completion Requirements

A feature is complete only when:

- Its requirements have been satisfied.
- Its implementation has been reviewed.
- Relevant tests have passed.
- No known critical errors remain.
- Its documentation has been updated where necessary.
- The project owner has approved the result.
