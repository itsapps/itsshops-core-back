# One workspace per Studio UI language, kept although Sanity moves to one schema per dataset

Status: accepted
Date: 2026-12-22

## Context

Field labels are plain strings in the schema, translated when the config is built. To offer the
Studio in several UI languages, `createItsshopsWorkspaces` returns one workspace per language
(`de`, `en`) on the same project and dataset. Sanity supports that (docs: Studio → Workspaces).

Each workspace deploys its own schema copy: same fields, different labels. Tools that read the
deployed schema can't tell which one counts:

- Sanity's MCP server looks for a workspace named `default` and finds none. Without `workspaceName`
  it writes and publishes **without schema validation** (only a warning in the result; seen 2026-12-22).
- `sanity schema validate` aborts without `--workspace <locale>`.

Sanity's MCP server calls "one authoritative schema per dataset" the goal; `workspaceName` for
choosing a schema is deprecated there since v2.43.0 (2026-10-27) but still works. No end date, and
no such announcement in the Studio's workspace and schema deployment docs (read 2026-12-22).

## Decision

Keep one workspace per UI language. Editors aren't affected, only outside tools.

- MCP calls that create, patch, publish or validate documents: pass `workspaceName: "de"` (any
  deployed locale; the fields are the same). Checked 2026-12-22 with `documents_validate`; custom
  validation rules never run there, only in the Studio.
- CLI: `--workspace <locale>`.

## Consequences

- Every further UI language adds a workspace and another schema copy.
- **Revisit** when Sanity names a date, or a shop needs a third UI language. Idea then, **not
  tested**: a single workspace whose UI language is kept in the browser; switching reloads the Studio
  and builds the labels in that language. To check first: the changed Studio URLs (`/de`, `/en`
  today: bookmarks, preview links), the schema extracted without a browser (default locale), and
  Sanity's own UI language switching along.
