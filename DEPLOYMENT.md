# Deployment and releases

## Hosting choice

GitHub Pages matches this release: HTML, CSS, JavaScript and static content, with browser-local progress. Hash routes work under a repository subpath without server rewrites. Authentication or server-side subscriptions would require additional services; Pages does not supply them.

GitHub Free supports Pages from public repositories. Private-repository Pages requires an eligible paid plan. Repository visibility must be selected by the owner separately from the website being public.

## Initial setup

1. Use the already authenticated GitHub owner `Annaa74`. Confirm with `gh auth status`; never paste a token into source files or chat.
2. Create `agentic-ai-guide` with the agreed visibility, initialize `main`, and push this source repository. Do not upload `node_modules`, `.site`, secrets, personal backups or archived layouts.
3. In repository **Settings → Pages → Build and deployment**, select **GitHub Actions**. The equivalent Pages API configuration uses `build_type: workflow`.
4. Run **Verify and deploy** from the Actions tab if the initial push ran before Pages was configured.
5. Wait for both `verify` and `deploy` to succeed. Use the deployment URL reported by GitHub, not an assumed URL.
6. Check HTTPS and the hosted homepage, a chapter, saved progress/reload, glossary, roadmap, asset requests and export/import. Check keyboard and mobile use in a real browser.

The workflows need Actions and Pages enabled. They use `contents: read` for verification and `pages: write` plus `id-token: write` only for deployment. No personal token is needed in workflow secrets. The `github-pages` environment records deployments.

## Each change

1. Make a focused change on a branch and open a pull request.
2. Let CI install with `npm ci`, verify source and production behavior, check release assets, and audit production dependencies.
3. Review the change and merge to `main`.
4. The main run builds a fresh artifact and deploys only after verification passes. A failed verification leaves the existing website unchanged. Overlapping deployments are serialized.
5. Confirm the deployment and the changed behavior on the public URL.

Branch protection can require the `verify` check before merges; this is a repository setting, not automatically enabled by the workflow. The deploy job itself always depends on verification. A GitHub Release/tag can label a milestone, but tags do not separately trigger this deployment workflow.

## Rollback

Revert the offending commit on `main`, then let the same build and deploy workflow run. This creates an auditable rollback without rewriting Git history. Changes to stored browser data need compatibility review: deploying older code does not undo a reader's local storage. Existing progress uses a versioned backup format.

## Before calling the launch complete

- Both GitHub jobs have succeeded and the reported URL responds over HTTPS.
- Public assets and routes work under the repository URL prefix.
- The owner has reviewed the public interface on desktop and mobile.
- Local progress is explained accurately; export/import handles the move from localhost.
- Newsletter signup remains clearly unavailable until a real provider account is configured and a confirmation flow is tested.
- Authentication is not advertised as available until implemented and tested.

## Official references

- [About GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages)
- [Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [GitHub CLI authentication](https://cli.github.com/manual/gh_auth_login)
