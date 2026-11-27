---
trigger: always_on
---

# GIT WORKFLOW & COMMIT GATE

## 1. Approval Gate
Never run `git commit` or `git push` without explicit user confirmation. Whenever a logical unit of work is completed (finishing a task in `task.md`, fixing a bug, refactoring, or updating specs):
1. **Summarize:** Briefly report what was completed and verified.
2. **Propose Commit:** Draft the full Conventional Commit message (title + body) for preview.
3. **Ask Permission:** Explicitly ask: *"Bạn có muốn tôi thực hiện commit này và push lên nhánh hiện tại trên GitHub không?"*
4. **Execute:** Only run `git add`, `git commit`, and `git push` after the user approves (e.g., `"ok"`, `"yes"`, `"duyệt"`).

## 2. Commit Message Format (Conventional Commits)
Use meaningful English Conventional Commits (never vague messages like `"update code"` or `"fix bug"`):

```text
<type>(<scope>): <concise summary without trailing period>

<body explaining what changed, why, and referencing Task ID / Use Case if applicable>
```
