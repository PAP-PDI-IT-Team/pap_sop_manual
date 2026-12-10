# Help Desk Request Handling

**Status:** Sample draft — not an approved procedure. Confirm the process owner, intake channel, priority rules, response targets, and escalation contacts before use. Bracketed items require local confirmation.

## Document details

| Field          | Entry                       |
| -------------- | --------------------------- |
| Process owner  | [Department / role]         |
| Approver       | [Approver / role]           |
| Version        | [Set after approval]        |
| Effective date | [Set after approval]        |
| Status         | Sample draft — not approved |

## Purpose and scope

This draft describes a consistent way to receive, assess, assign, resolve, and close IT support requests. Confirm which services, users, incidents, and service requests are covered before adopting it.

Use the approved support channel: **[Support portal, email, or other channel]**. Do not send passwords, authentication codes, or secret keys in a request.

## Proposed request-handling flow

```mermaid
flowchart TD
    A([Request received]) --> B[Record and acknowledge the request]
    B --> C[Assess impact and assign using approved rules]
    C --> D{Resolved within the assigned team's authority?}
    D -->|Yes| E[Confirm outcome and close the record]
    D -->|No| F[Escalate or reassign to an authorized owner]
    F --> G[Continue work and update the requester]
    G --> D
```

## Procedure

| Step                    | Action                                                                                                                                                                                                                                                                    | Responsible role                  | Record or outcome                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | -------------------------------------- |
| 1. Submit               | Send the request through **[approved support channel]**. For a service outage or urgent risk, use **[approved urgent reporting route]**.                                                                                                                                  | Requester                         | Request submitted                      |
| 2. Record               | Capture the requester's name and contact, affected service or device, a clear description, when the issue began, its observed impact, and relevant evidence. Use approved secure channels for sensitive information; never request passwords or authentication secrets.   | Help Desk / assigned support role | Request record with a reference number |
| 3. Acknowledge          | Confirm receipt, provide the reference number, and explain the next update point according to **[approved communication target]**. Do not promise an unapproved resolution time.                                                                                          | Help Desk / assigned support role | Acknowledgement sent                   |
| 4. Assess and assign    | Categorize the request and assess impact and urgency using **[approved priority matrix]**. Assign an authorized owner. If the issue may involve a security or privacy incident, follow **[approved incident escalation process]**.                                        | Help Desk / triage role           | Category, priority, and owner recorded |
| 5. Investigate          | Troubleshoot using approved tools and access. Record actions and results. Get the required approval before making disruptive changes or accessing information outside the assigned role.                                                                                  | Assigned support role             | Work notes and status updates          |
| 6. Escalate when needed | If the issue is outside the assigned role's authority or expertise, transfer it to **[team / role]** with the relevant record and notify the requester. Keep ownership and follow-up clear during the handoff.                                                            | Current owner                     | Handoff and new owner recorded         |
| 7. Confirm and close    | Tell the requester what was done and any next steps. Confirm the issue is resolved when practical. If confirmation is unavailable, apply **[approved follow-up and closure rule]**. Record the resolution and close the request according to **[approved closure rule]**. | Assigned support role             | Resolution and closure recorded        |

## Suggested request details

- Requester name and approved contact method
- Affected device, application, account, or service
- What happened and what the requester expected
- When the issue started and whether it is still occurring
- Who or what work is affected
- Steps already tried and the result
- Relevant screenshots or error text, with sensitive data removed

## Details to confirm before approval

- Supported users, services, request types, and exclusions
- Official support and urgent-reporting channels and service hours
- Process owner, triage role, authorized support roles, and approver
- Priority definitions, response targets, and update frequency
- Security and privacy incident escalation contacts and process
- Access, approval, handoff, follow-up, and closure rules
- Record system, retention period, and handling of sensitive evidence
