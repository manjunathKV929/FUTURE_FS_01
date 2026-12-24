# Threat Model

## 1. Scope

Assets: public website, deployment configuration, contact submissions, email provider credentials, optional stored messages, and owner identity/contact information.

## 2. Threat actors

- Automated spam bots.
- Opportunistic attackers scanning public endpoints.
- Malicious visitors submitting crafted input.
- Compromised third-party dependency or integration.
- Accidental exposure caused by repository or deployment misconfiguration.

## 3. Threat scenarios

| Threat | Impact | Mitigation |
|---|---|---|
| Contact-form spam | Inbox flooding, provider quota exhaustion | Rate limits, validation, honeypot/challenge, quotas |
| Email header injection | Abuse of notification system | Structured provider API, strict validation |
| Secret committed to Git | Unauthorized provider/API use | Secret scanning, environment variables, rotation |
| XSS through submitted content | Visitor/admin compromise if content is rendered | Never render raw HTML; contextual output encoding |
| Dependency compromise | Frontend or server compromise | Minimize dependencies, update and audit |
| Oversized request | Resource exhaustion | Body-size limits, rate limits |
| Fake project links/content | Reputational damage | Owner verification and link checks |
| Private information published | Privacy harm | Content review and data minimization |
| Misconfigured CORS | Unauthorized cross-origin use | Same-origin default, explicit allowlist |
| Provider outage | Contact submissions fail | Clear failure message and secondary contact method |

## 4. Risk prioritization

Prioritize:
1. Exposed secrets.
2. Abuse of the contact endpoint.
3. Public exposure of private information.
4. Unsafe rendering of visitor content.
5. Broken deployment and third-party integration.

## 5. Operational response

If a secret is exposed:
1. Revoke/rotate it at the provider.
2. Remove it from active configuration and repository history where practical.
3. Review provider usage/logs.
4. Redeploy with the replacement secret.
5. Record the incident and prevention action.

If the contact endpoint is abused:
1. Temporarily disable or throttle it if necessary.
2. Review rate-limit and provider logs.
3. Tighten validation and abuse controls.
4. Restore service after verification.

## 6. Residual risk

A public website cannot guarantee that it is impossible to attack. Security is an ongoing process of reducing risk, monitoring dependencies, reviewing configuration, and responding to incidents.
