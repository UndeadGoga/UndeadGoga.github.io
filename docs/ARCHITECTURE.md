# Architecture

## Current release architecture

The application is a Vite-built React single-page application. `src/main.tsx` mounts `App`, which loads the design tokens and renders `DesktopShell`.

```text
App
└── DesktopShell
    └── PreferencesProvider
        └── DesktopShell
            ├── WindowManagerProvider
            │   ├── DesktopContent
            │   │   ├── DesktopShortcut[]
            │   │   ├── lazy WindowFrame -> applications
            │   │   └── Taskbar
            │   └── window-manager reducer/context
            └── BootScreen
```

`src/config/` contains branding and desktop registry data. `src/data/` contains editable personal content. Application components consume data rather than embedding personal claims in UI layout.

## Professional content

Professional data is split into focused typed modules:

- `profile.ts` — public identity and summary;
- `projects.ts` — case files and evidence links;
- `skills.ts` — domain groups and confirmed technologies;
- `experience.ts` — verified practical experience;
- `education.ts` — verified education records;
- `certifications.ts` — verified credentials;
- `contacts.ts` — approved public contact channels.

The application renders empty or pending states when collections have not been approved. This makes the UI ready for content onboarding without publishing sample qualifications.

Phase 3 applications:

- `CvViewer` — PDF actions plus an accessible HTML resume alternative;
- `CaseFiles` — data-driven project archive;
- `TechnicalArsenal` — skill domain index without numeric ratings;
- `Credentials` — experience, education, and certification archive;
- `Communications` — validated direct links and clipboard action.

`utils/links.ts` permits only HTTPS external links and valid `mailto:` values. External links opened in new tabs use `noopener noreferrer`.

## Interactive applications

### Virtual terminal

`src/terminal/commands.ts` contains an explicit command registry. `filesystem.ts` contains the complete in-memory virtual filesystem. Commands return typed results that can update the virtual path or request opening a registered application. No command is passed to the host, no dynamic code is evaluated, and no browser network operation is initiated by the terminal.

### Media manifest and archive

`scripts/generate-media-manifest.mjs` recursively scans `public/memes/` during `predev` and `prebuild`. It accepts only the configured media extensions, records relative POSIX paths, filenames, media type, and byte size, and keeps empty directories in the manifest. `scripts/validate-media-manifest.mjs` rejects duplicate paths, traversal segments, invalid sizes, and unsupported extensions and warns for files larger than 25 MB.

`MemesArchive` requests `generated/media-manifest.json` only when the application is mounted. It renders media from the manifest with URL-encoded path segments. Images are lazy-loaded, videos use `preload="none"` only in the viewer, and no media is uploaded or executed as HTML/script content.

## Shell experience

`PreferencesProvider` stores validated UI-only settings under `sentinel-os.ui-preferences.v1`. Settings include CRT scanlines, wallpaper grid, reduced motion, and the session boot sequence. The provider catches storage failures and falls back to defaults without blocking the application.

`BootScreen` is a visual introduction to the fictional public workstation. It uses `requestAnimationFrame`, has a visible skip action, records completion only in session storage, and bypasses the animation when reduced motion is requested. It does not gate access to Recruiter Mode or personal data.

Secondary applications are imported with `React.lazy` and rendered under a shared loading status. The production build therefore keeps the initial shell chunk smaller and emits individual application chunks while retaining static Vite output.

Accessibility refinements include a skip link, semantic desktop region, dialog semantics for windows, Escape-to-close for the focused window, keyboard-visible controls, status announcements, and preserved focus rings. CSS also responds to `prefers-reduced-motion: reduce`.

### Research and diagrams

`CyberLab` and `InfrastructureViewer` consume separate typed data modules. Their empty states explicitly require authorization and public-disclosure review before records are added.

## Window manager

The typed `useReducer` implementation supports opening, focusing, closing, minimizing, maximizing, restoring, resetting, and updating window geometry. Pointer interaction is isolated in `WindowFrame`, while `bounds.ts` applies minimum dimensions and viewport/taskbar constraints.

Window layout persistence is implemented in `persistence.ts` under the versioned `sentinel-os.window-layout.v1` localStorage key. Only window rectangles and maximize state are persisted. Invalid or unavailable storage falls back to the default layout without blocking the application.

The resize handle is also a keyboard control: Arrow keys change dimensions by a small step and Shift+Arrow uses a larger step. Dragging and resizing are disabled on compact viewports, where the mobile launcher and full-window presentation are used instead.

## Deployment and DevSecOps model

The output is static and intended for GitHub Pages. Vite's `base` is configurable through `VITE_BASE_PATH`; `.github/workflows/pages.yml` obtains the Pages base path from `actions/configure-pages` and passes it into the production build. The workflow uploads `dist` with `actions/upload-pages-artifact` and deploys it with `actions/deploy-pages` using the `github-pages` environment.

The CI workflow runs `npm ci`, lint, strict typecheck, unit tests, and production build on `main` pushes and pull requests. The generated `dist` directory is uploaded as a short-retention artifact. Concurrency groups cancel stale verification and deployment runs.

Security automation is separated by purpose:

- `codeql.yml` runs CodeQL security-and-quality analysis for JavaScript/TypeScript;
- `security.yml` blocks high-or-critical production dependency findings, uploads the complete audit JSON for development dependencies, and runs Gitleaks;
- `dependency-review.yml` checks pull-request dependency changes for vulnerabilities and disallowed licenses;
- `dependabot.yml` schedules npm and GitHub Actions update proposals.

Workflow permissions are read-only by default. Pages deployment receives `pages: write` and `id-token: write`; CodeQL receives `security-events: write` only for its analysis job. No repository secrets are required beyond GitHub's built-in deployment and Gitleaks tokens.

The production dependency graph currently passes the high-severity audit. The complete development graph still reports 6 findings (3 moderate, 1 high, and 2 critical) through the existing Vite/Vitest toolchain, with a major upgrade proposed by npm. That report is retained as an artifact and documented for an explicit compatibility upgrade rather than hidden by an automatic breaking change.

## Release and maintenance

Before a release, review the public data modules and confirm that profile, CV, contact, project, credential, lab, infrastructure, and media content is verified, owned, or licensed for publication. Run lint, typecheck, unit tests, production build, production audit, media generation/validation, and production-preview smoke checks. Verify the root URL and any configured `VITE_BASE_PATH` build before publishing.

The GitHub Pages workflow runs CI, builds with the Pages-provided base path, uploads `dist`, and deploys the static artifact. There is no runtime service to maintain. Ongoing maintenance consists of reviewing Dependabot proposals, checking the full audit artifact, updating approved content, and repeating release verification after source, dependency, configuration, or media changes.

## Completed phases

- Phase 2: pointer-based dragging/resizing, taskbar controls, layout persistence, and mobile launcher — completed.
- Phase 3: centralized professional data, CV viewer, case files, technical arsenal, credentials, communications, and recruiter navigation — completed.
- Phase 4: read-only virtual terminal, media manifest, meme archive, Cyber Lab, and Infrastructure Viewer — completed.
- Phase 5: boot experience, local UI preferences, accessibility refinements, SEO metadata, favicon, responsive polish, and lazy application loading — completed.
- Phase 6: CI, CodeQL, dependency scanning, secret scanning, Dependabot, and Pages deployment — completed.
- Phase 7: final content, security, media, production-path, accessibility, and release verification — completed.
