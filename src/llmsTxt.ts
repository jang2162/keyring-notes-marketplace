/**
 * `GET /llms.txt` 본문(llmstxt.org 꼴). 규칙: docs/guideline/web/00-llms-txt.md.
 * 서버에 공개 주소 설정이 없으므로(TLS·주소는 앞의 리버스 프록시가 정한다) 주소를 적지 않고 경로만 적는다.
 * 라우트·헤더·CLI 를 바꾸면 같은 커밋에서 여기도 고친다 — test/marketServe.test.ts 가 적힌 경로를 실제로 불러 본다.
 */
export const LLMS_TXT = `# Keyring Notes marketplace repository

> A static package repository for Keyring Notes widgets, themes and languages. It serves an index and the package files over plain GET, with no login.

## Who uses it

- The Keyring Notes app, to list and install packages from this repository.
- People who run their own repository with the \`keyring-notes-market\` Docker image.

## Setup

- Nothing to install to read it. Every route is public and read-only; there are no accounts or tokens.
- The app only accepts https repositories, so the server sits behind a TLS reverse proxy. Use the address you were given for this repository and append the paths below.

## API

All routes accept \`GET\` and \`HEAD\` only. Other methods return \`405\` with \`Allow: GET, HEAD\`. Responses are never compressed.

- \`/index.json\`: the package index (\`application/json\`, \`Cache-Control: public, max-age=60\`). It lists every package id, its versions, and each version's files with their \`sha256\`.
- \`/packages/<scope>/<name>/<version>/<file>\`: one file of a package version, for a package id \`@<scope>/<name>\` (\`application/octet-stream\`, \`Cache-Control: public, max-age=31536000, immutable\`). Only files listed in \`index.json\` are meant to be fetched.
- \`/llms.txt\`: this document (\`text/plain; charset=utf-8\`).
- Anything else returns \`404\`.

To install a version, read \`index.json\`, fetch each listed file from \`/packages/...\`, and check its \`sha256\` against the index.

## Command line

The \`keyring-market\` CLI in the image checks and indexes package folders laid out as \`<scope>/<name>/<version>/\`:

- \`keyring-market check <package folder>\`: validate one version folder. Exits with \`1\` on an error.
- \`keyring-market index <repository folder> [--name <name>]\`: write \`index.json\` (only when it changes).
- \`keyring-market serve <repository folder> [--host <address>] [--port <port>] [--rebuild-seconds <seconds>] [--name <name>]\`: serve the folder and rebuild \`index.json\` periodically.

## Rules

- Do not try to upload or change packages over HTTP. Packages are managed in the server's folder; \`index.json\` is rebuilt from it.
- A version is immutable once published. Publish a new version instead of changing files of an existing one.
`;
