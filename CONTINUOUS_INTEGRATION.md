# Automated project checks

Change 29 adds `.github/workflows/ci.yml`. Every push, pull request and manual workflow dispatch runs two independent Ubuntu 24.04 jobs on Node 22:

| Check | Commands |
| --- | --- |
| Frontend tests, lint and build | `npm ci`, `npm test`, `npm run lint`, `npm run build` in `frontend` |
| Backend tests with FFmpeg | Install FFmpeg from the runner's Ubuntu repositories, `npm ci`, `npm test` in `backend` with `FFMPEG_PATH=/usr/bin/ffmpeg` |

The encoder path enables the six real compatible-audio/artwork/normalization tests that local runs skip when FFmpeg is absent. Both jobs use committed lockfiles; no root dependency installation, MongoDB server, Supabase account or production credentials are needed. Existing tests use generated media fixtures and test identities/mocked services. CI does not run imports, workers, retention reports or deployment commands against production.

Official checkout/setup-node actions are pinned to full commits, with read-only repository permissions and checkout credential persistence disabled. npm package caching is keyed to each package lockfile; no project output, private data or build artifact is uploaded. Each job has a 15-minute limit. A newer run on the same Git ref cancels the older run.

Frontend lint currently reports existing warnings without failing; errors fail the job. The build's existing large-bundle advisory is also non-fatal. npm installation can report dependency advisories; dependency remediation is separate work, and no packages are upgraded in this batch.

## Using the checks

Open the repository's Actions tab and select **Project checks**. Inspect the failed job/step before retrying. Pull requests display the two job checks; requiring them before merging needs a separate branch rule in GitHub settings. This workflow does not itself block direct pushes or deployment, and no branch rules are changed.

Workflow failure must be fixed in source or configuration, rather than hidden with `continue-on-error` or disabled tests. If the runner cannot download dependencies or FFmpeg, the installation step fails explicitly. GitHub Actions availability, repository policy and hosted runner capacity can also prevent a run.

These checks establish automated regression/build coverage. Hosted auth/media storage, backup restoration, browser/mobile playback and actual audible equalizer acceptance remain separate requirements. Offline work stays deferred.

## First verified run

On 2026-12-16, [run 1](https://github.com/bharathreddy55/AetherCast-MERN/actions/runs/49854099692) for `2c92294011872ab82a270e70b887e6ce6586f42e` completed both jobs successfully. Linux/Node 22 locked installs passed; frontend completed 153 tests, lint and build; backend completed all 386 tests across 29 suites with no skips using FFmpeg 6.1.1. The six real encoder tests therefore passed in CI, not just their mocked counterparts. Existing lint/bundle advisories remain. This is CI verification, not a production deployment or hosted listening test.
