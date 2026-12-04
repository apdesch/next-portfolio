---
name: release
description: Commit, push, open a pull request and deploy to production. Use when Adam says "ship it" or asks to commit, push, open a PR, merge or deploy.
---

Only when Adam has asked to push or deploy. "Ship it" means all steps.

1. `pnpm check` and `pnpm build` pass. If work is uncommitted and Adam hasn't approved a message
   yet, show the diff summary and proposed message first. Commit messages end with the
   Co-Authored-By line. The branch must be current with `origin/main`.
2. `git push -u origin <branch>`, then `gh pr create --base main` with a short summary, any
   migration, how it was tested, and `Closes #<issue>` when it builds a roadmap issue.
3. `gh pr checks <number> --watch`: CI ("check") and the Vercel preview must pass. If a check fails,
   read its log and fix it.
4. Merge with `gh pr merge <number> --merge` only if Adam asked to deploy; otherwise give Adam the
   PR link.
5. Wait for the Vercel status on the merge commit, then `curl` the changed pages on
   https://apdesch.com to confirm.
6. `git checkout main && git pull --ff-only`, then delete the merged branch locally and on GitHub
   (`git branch -d`, `git push origin --delete`).
