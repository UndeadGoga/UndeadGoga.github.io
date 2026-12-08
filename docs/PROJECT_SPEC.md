# SENTINEL OS Project Specification

## Approved scope

SENTINEL OS is an original static personal portfolio presented as a fictional security operations workstation. It combines an interactive desktop interface with a direct recruiter-friendly portfolio path.

The project must demonstrate Information Security, DevSecOps, application security, security automation, infrastructure security, cloud security, and secure software development interests without fabricating the owner's qualifications.

## Phase 1 acceptance criteria

- React, TypeScript strict mode, and Vite foundation exists.
- The site has centralized configuration and editable profile data.
- A responsive SENTINEL OS desktop shell is available.
- Personnel File opens by default.
- A direct Recruiter Mode is available from the workstation.
- The design uses reusable CSS tokens and the approved dark technical visual direction.
- Placeholder personal data is clearly marked as pending verification.
- The repository contains persistent instructions and project documentation.
- The project is prepared for later static GitHub Pages deployment.

## Guardrails

- No backend, database, authentication, paid API, analytics, or AI runtime.
- No secrets, private data, or unverified professional claims.
- No actual shell execution in the client-side terminal planned for later phases.
- No copied proprietary assets, source code, logos, or game assets.
- The interactive desktop must enhance, not hide, professional content.

## Phase 2 acceptance criteria

- Window frames can be focused and reordered through the window manager.
- Desktop windows support pointer dragging and bounded bottom-right resizing.
- Window controls support minimize, maximize, restore, and close.
- Window geometry is constrained to the viewport and stays above the taskbar.
- A keyboard-accessible resize control is available.
- Layout preferences persist only as non-sensitive local UI state.
- Reset desktop layout clears the persisted layout and restores defaults.
- Taskbar buttons can open, focus, and restore applications.
- Mobile view uses a touch-friendly application launcher instead of window dragging.
- Reduced-motion and visible-focus behavior remain available.

## Phase 3 acceptance criteria

- Editable professional content is centralized in typed data modules.
- The Personnel File exposes identity, summary, target roles, location, availability, languages, CV status, and recruiter actions.
- CV Viewer supports PDF viewing, download/open actions when a PDF is available, and a clear fallback when it is not.
- An accessible HTML resume alternative is available when the PDF is pending.
- Case Files renders verified projects from centralized data and provides a clear empty state when none are published.
- Technical Arsenal groups skills by security and engineering domain without fabricated percentages.
- Credentials renders verified experience, education, and certifications from centralized data.
- Communications provides validated external links and a copy-email action without a backend form.
- Recruiter Mode provides direct navigation to CV, projects, skills, credentials, communications, and the workstation.
- Missing personal records remain visibly pending and are never presented as verified facts.

## Phase 4 acceptance criteria

- The terminal is a client-side virtual terminal with a fixed command registry and no host shell access.
- Terminal input supports command history, Arrow-key navigation, Tab completion, virtual paths, read-only virtual files, and safe application opening.
- Terminal commands include the approved portfolio commands, including `memes`, `cd memes`, `ls memes`, and `open memes`.
- Cyber Lab clearly limits content to authorized labs, CTFs, defensive experiments, and reviewed write-ups.
- Infrastructure Viewer supports public architecture record types without exposing private infrastructure.
- MEMES_ARCHIVE loads a generated local manifest only when the application is opened.
- The media manifest recursively scans `public/memes/`, records folders, names, relative paths, types, and sizes, and ignores unsupported files.
- Media paths are validated against traversal and extension allowlists and safely encoded for URLs.
- The archive supports nested folders, breadcrumbs, search, sorting, grid/list modes, empty states, lazy image loading, on-demand video playback, file metadata, download, and previous/next viewing.
- The archive remains public read-only and has no upload, authentication, backend, database, or credential flow.

## Phase 5 acceptance criteria

- A fictional boot sequence introduces the workstation, can be skipped, and is bypassed for reduced-motion users and repeat visits in the same browser session.
- Local display preferences provide controls for CRT effects, wallpaper grid, reduced motion, and the boot sequence.
- Preferences are versioned, validated, stored locally, and resettable without a backend or personal data submission.
- The shell provides a keyboard-accessible skip link, visible focus states, semantic regions, accessible loading/status messaging, and Escape-to-close for the focused window.
- Decorative motion and effects respect both the operating system reduced-motion preference and the local reduced-motion setting.
- The initial shell keeps the default Personnel File entry point while secondary applications load lazily when needed.
- The document contains useful title, description, Open Graph, Twitter, canonical, theme-color, color-scheme, robots, and favicon metadata.
- The visual system receives responsive and mobile polish without fabricating personal content or changing the fictional/public-only positioning.
- Production build output demonstrates split application chunks and remains compatible with static GitHub Pages hosting.

## Phase 6 acceptance criteria

- Pull requests and pushes to `main` run reproducible CI with `npm ci`, lint, strict typecheck, unit tests, and production build.
- CI uploads the generated static build as a short-retention artifact for inspection.
- GitHub Pages deployment builds the site with the Pages-provided base path and uses the official Pages artifact/deploy actions.
- GitHub Actions permissions follow least privilege: read-only contents by default, Pages write and OIDC only for deployment, and security-events write only for CodeQL analysis.
- CodeQL analyzes JavaScript and TypeScript on pushes, pull requests, and a scheduled weekly run.
- Production dependencies are checked with a blocking high-severity npm audit.
- Full dependency audit output is retained as a CI artifact so development-toolchain findings remain visible.
- Pull requests receive dependency review with high-severity and disallowed-license checks.
- Gitleaks scans repository history and current files without adding secrets or credentials to the repository.
- Dependabot monitors npm and GitHub Actions dependencies weekly.
- Existing development dependency findings are documented with their required major-version remediation rather than hidden or falsely reported as resolved.
- Local and workflow checks remain compatible with static GitHub Pages hosting and do not add a backend, analytics, authentication, or AI runtime.

## Phase 7 acceptance criteria

- Final public content review removes misleading placeholders and keeps unverified personal information visibly pending or empty.
- Release verification covers lint, strict typecheck, unit tests, production build, production dependency audit, full audit review, media generation/validation, and workflow configuration checks.
- Accessibility and best-practice findings from the production preview are resolved where the source identifies an actionable issue.
- The media archive is verified against its generated manifest, including empty-folder behavior and safe public read-only rendering.
- Desktop and mobile responsive paths are reviewed, including the mobile launcher and full-window application presentation.
- Root and configured GitHub Pages base paths produce valid static asset links and deployable output.
- Deployment and maintenance instructions explain the GitHub Pages artifact flow, content review, dependency review, and post-change verification.
