# Security Policy

## Supported versions

Only the latest release on `main` is supported.

## Reporting a vulnerability

Please **do not** open a public issue for security problems. Use GitHub's private vulnerability reporting: open the repository's **Security** tab and choose **Report a vulnerability**. (Maintainer: enable private vulnerability reporting in the repository settings after publishing.)

Include: a description, steps to reproduce, affected URL or version, and impact. You can expect an acknowledgement within a few days. This is a volunteer project, so timelines are best effort.

## Scope

DevToolkit is a static, client-side site with no backend, accounts or stored user data. Relevant issues include cross-site scripting, anything that causes tool input to leave the browser, unsafe dependencies, or weaknesses in the deployment configuration (`vercel.json`).

Out of scope: findings that require a compromised browser or device, and the correctness of hashes as a security control (hashing is not encryption).

## Privacy guarantee

Tool input must never be uploaded, logged or transmitted. A change that breaks this is treated as a security issue.
