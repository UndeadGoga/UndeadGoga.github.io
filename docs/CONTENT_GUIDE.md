# Content Guide

## Onboarding checklist

- [ ] Replace the pending profile name in `src/data/profile.ts` with the approved public name.
- [ ] Replace the pending summary with a truthful professional summary.
- [ ] Confirm target roles, availability, and location.
- [ ] Confirm language names and proficiency levels.
- [ ] Add verified GitHub, LinkedIn, and email links.
- [ ] Add a reviewed PDF to `public/cv/cv.pdf`.
- [ ] Add only verified experience, education, certifications, and projects in the typed data files.
- [ ] Review all public text before deployment.

## Rules

Use `state: "pending"` while information is being checked. Do not replace missing information with plausible examples. Do not use skill percentages. Prefer a short honest description or an empty state over an unsupported claim.

External links must be complete HTTPS URLs, except for `mailto:` links. Validate every link manually before publishing. CV files must contain only the intended public information.

## Typed data files

- `src/data/profile.ts` — identity, summary, location, availability, languages, and target roles.
- `src/data/projects.ts` — project case files. Add public evidence only.
- `src/data/skills.ts` — domain groups and technologies. Do not add percentage ratings.
- `src/data/experience.ts` — verified roles and practical experience.
- `src/data/education.ts` — verified institutions and programs.
- `src/data/certifications.ts` — verified certificates, issuers, dates, and credential URLs.
- `src/data/contacts.ts` — approved public email and professional profile URLs.

The UI intentionally displays pending or empty states for the current empty collections. Do not populate these files with example companies, certificates, repositories, metrics, or technologies merely to make the interface look complete.

## Media upload workflow

1. Confirm that every image, GIF, or video is owned by you or licensed for public publication.
2. Choose one of the public categories under `public/memes/`.
3. Add JPG, JPEG, PNG, WebP, GIF, AVIF, MP4, or WebM files. Nested folders are supported.
4. Use descriptive filenames. Spaces and Unicode filenames are supported.
5. Do not add HTML, SVG uploads, scripts, executables, archives, credentials, or private files.
6. Run `npm run generate:media` after adding the script if a standalone generation command is introduced, or run `npm run build`; `prebuild` generates and validates the manifest automatically.
7. Review warnings for files larger than 25 MB and optimize oversized media where practical.
8. Run `npm run validate:media`, `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build`.
9. Open MEMES_ARCHIVE and check folders, filenames, thumbnails, and viewer behavior.
10. Commit the media files and generated manifest together when the archive is ready for publication.

The archive has no anonymous upload mechanism. Adding media is a repository content change and will later be deployed through the approved GitHub Actions workflow.

## Updating profile data

Edit `src/data/profile.ts`. UI components should not be changed for ordinary content edits. Keep labels and application behavior in `src/config/` or `src/i18n/` as those modules are introduced.
