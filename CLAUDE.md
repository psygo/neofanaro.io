# Architecture & coding management

## Don't repeat code

If the same (or near-identical) logic or markup appears in two places, extract it into a shared component, hook, or utility rather than copy-pasting. Before writing new UI or logic, check whether an existing component already does it (e.g. the `Article*` family in `src/components/articles/`, `@hooks`, `@utils`) and extend or reuse it instead of duplicating. A second copy is the signal to abstract — don't wait for a third.

## Commit and push automatically

After completing a task, commit the changes and push to `main` without asking for confirmation first — this is a solo project with no PR review step. Prefer atomic commits: one logical change per commit, rather than bundling unrelated changes together. Still follow the repo's normal commit hygiene (meaningful messages, no secrets staged).

## Audit every 10 commits

The commit SHA of the last full audit is tracked in `.claude/last-audit-commit`. Before starting new work, check the commit count since that marker:

```bash
git rev-list $(cat .claude/last-audit-commit)..HEAD --count
```

If it's 10 or more, start the audit immediately and on your own — never ask whether to run it, the user has already approved it here. Run a full codebase audit first (architecture consistency, dead code, duplicated logic, schema drift) using the `code-review` or `adversarial-reviewer` skill against the full `main` branch rather than a diff, then update `.claude/last-audit-commit` to the current `HEAD` SHA before continuing with the requested task.

## Don't touch article content text

Never edit the prose/text content of an article entry (`src/components/articles/entries/*.tsx`) unless explicitly asked to in that same request. Structural or styling work on those files (props, layout, imports) is fine — the wording itself is off-limits without explicit instruction.

## Format with Prettier

Run `npx prettier --write` on every file you create or edit before committing. Don't hand-format or second-guess its output.

## Lint Markdown files

Run `npm run lint:md` after creating or editing any `.md` file and fix what it reports before committing. Config lives in `.markdownlint.json` (line-length is disabled; everything else is default).

## Run database migrations yourself

After generating a Drizzle migration (`npx drizzle-kit generate`), apply it with `npx drizzle-kit migrate` rather than leaving it for the user — commit the migration files first, then run it. Report what was applied.

The database's `drizzle.__drizzle_migrations` history is out of sync with the `drizzle/` folder (the schema was applied by other means), so `migrate` exits 1 without applying anything; check the column or table afterwards instead of trusting the exit text. Apply the generated SQL (the `drizzle/NNNN_*.sql` file, nothing more) directly against the database with a small script, then read the column or table back to verify.

This is standing approval: apply schema migrations without asking first, and report what was applied. It covers only the migration you generated for the task at hand; data changes to existing rows (updates, deletes) still need the user's explicit say-so.
