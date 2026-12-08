# SENTINEL OS

**Personal Security Operations Workstation**

SENTINEL OS is a static React portfolio interface for presenting verified professional information through an original security-operations workstation while keeping a conventional Recruiter Mode available from the first screen.

## Phase 7 status — final release pass

The final release pass reviewed public content for unsupported claims, kept unverified profile data in explicit pending or empty states, validated the media archive, checked production asset paths, and verified the desktop shell in a production preview. The workstation remains a fictional static interface and the recruiter path remains available through the desktop and taskbar.

## Technology

- React and TypeScript with strict compiler settings
- Vite
- CSS custom properties for the visual system
- Vitest and React Testing Library for component behavior
- Static GitHub Pages deployment
- No backend, database, authentication service, analytics, or AI runtime dependency

## Local development

Requirements: Node.js LTS and npm.

```bash
npm ci
npm run dev
```

Useful commands:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run preview
npm run generate:media
npm run validate:media
npm run audit:production
```

Use `npm ci` for reproducible installs.

## Content onboarding

Editable content is centralized in `src/data/`. Replace placeholders only with verified information:

1. Update `src/data/profile.ts`.
2. Add verified projects, experience, education, and certifications in the typed data files.
3. Add a CV to `public/cv/` when one is ready.
4. Update contact links only after checking every URL.

See [`docs/CONTENT_GUIDE.md`](docs/CONTENT_GUIDE.md) for the content rules and onboarding checklist.

## Documentation

- [`AGENTS.md`](AGENTS.md) — persistent instructions for future development sessions
- [`docs/PROJECT_SPEC.md`](docs/PROJECT_SPEC.md) — approved project requirements
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — current architecture and decisions
- [`docs/CONTENT_GUIDE.md`](docs/CONTENT_GUIDE.md) — safe content editing workflow
- [`docs/PROGRESS.md`](docs/PROGRESS.md) — phase tracking and verification status

## Media archive

Add owned or licensed media under `public/memes/`:

```text
public/memes/devsecops/
public/memes/cybersecurity/
public/memes/linux/
public/memes/programming/
public/memes/networking/
public/memes/office/
public/memes/random/
```

Supported extensions are JPG, JPEG, PNG, WebP, GIF, AVIF, MP4, and WebM. The manifest is regenerated automatically before development and production builds. Unsupported files are ignored, videos are not downloaded until opened, and large files produce build warnings. See `docs/CONTENT_GUIDE.md` for the complete upload workflow.

Deployment, content review, media archive, and security details are documented in the project files. CI/CD, security automation, dependency monitoring, and GitHub Pages deployment are included.

## Deployment

The target is root-level GitHub Pages at `https://undeadgoga.github.io/`. The `Deploy to GitHub Pages` workflow runs on Node.js 24 LTS, builds with the Pages-provided base path, and deploys `dist/` through the official Pages artifact flow. Workflow actions are pinned to verified release commit SHAs. No changes are pushed automatically by local development.

## DevSecOps workflows

The repository includes:

- `CI` — reproducible install, lint, strict typecheck, unit tests, production build, and build artifact upload;
- `Deploy to GitHub Pages` — static build and Pages artifact deployment on `main`;
- `CodeQL` — JavaScript/TypeScript security and quality analysis;
- `Security checks` — production dependency audit, full audit report artifact, and Gitleaks secret scanning;
- `Dependency review` — pull-request dependency vulnerability and license review;
- Dependabot updates for npm packages and GitHub Actions.

Useful local security commands:

```bash
npm run audit:production
npm run audit:full
```

The production dependency graph currently has no high-or-critical audit findings. The development toolchain retains 6 known findings (3 moderate, 1 high, and 2 critical) in the Vite/Vitest toolchain that require a major-version compatibility review; the full audit is therefore uploaded as a visible CI artifact instead of being suppressed.
