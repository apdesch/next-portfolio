---
name: release
description: Push committed work, open a pull request and deploy it to production. Use when Adam asks to push, open a PR, merge or deploy.
---

Only when Adam has asked to push or deploy.

1. `pnpm check` and `pnpm build` pass; work is committed; branch is current with `origin/main`.
2. `git push -u origin <branch>`, then `gh pr create --base main` with a short summary, any
   migration, and how it was tested.
3. `gh pr checks <number> --watch`: CI ("check") and the Vercel preview must pass. If a check fails,
   read its log and fix it.
4. Merge with `gh pr merge <number> --merge` only if Adam asked to deploy; otherwise give Adam the
   PR link.
5. Wait for the Vercel status on the merge commit, then `curl` the changed pages on
   https://apdesch.com to confirm.
6. `git checkout main && git pull --ff-only`. Ask before deleting branches.
