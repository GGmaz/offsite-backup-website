# Git permissions

Do not run `git add`, `git commit`, or `git push` without the user's explicit permission for the current changes. A previous commit or push request does not authorize later changes. Fixing a bug or editing files does not authorize staging, committing, or pushing them.

An explicit request to push the current changes (for example, "odradi push") authorizes the full sequence without separate confirmation. From the repository root, review the changes, run `git add .`, check the staged diff, run `git commit -m "<short English summary>"`, then run `git push`. If there is nothing to commit, skip the commit and push any pending commits. Respect any narrower scope the user specifies. Keep credentials and private project records out of the commit.

Other shortcuts do not grant Git permission. Do not automatically build, publish, force-push or rewrite history as part of Git operations.

Keep commit messages simple. Use one English line of at most 50 characters including spaces. Prefer shorter wording.

## Website languages and search

- Apply every visual, layout, navigation, accessibility and interaction change to both Serbian and English, including new pages. Test both languages on mobile and desktop. Preserve equivalent user journeys with natural translations.
- Limit SEO improvements, keyword and competitor research, AI search work and search reporting to the Serbian market and Serbian pages. Do not optimize English copy or metadata for search. Preserve functional English routes, indexing, canonical links and reciprocal language annotations.
