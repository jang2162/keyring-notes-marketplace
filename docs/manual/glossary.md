# Glossary · 용어집

English terms used in this manual and the Korean terms used in the Korean manual. Terms of the app itself are in the [Keyring Notes glossary](https://github.com/jang2162/keyring-notes/blob/main/docs/manual/glossary.md).

영어 문서의 용어와 한국어 문서에서 쓰는 용어의 대응입니다. 앱 자체의 용어는 [Keyring Notes 용어집](https://github.com/jang2162/keyring-notes/blob/main/docs/manual/glossary.md)에 있습니다.

| English | 한국어 | Meaning |
| --- | --- | --- |
| marketplace | 마켓플레이스, 마켓 | Repositories of widgets, themes and languages the app can install from |
| repository, marketplace repository | 저장소, 마켓 저장소 | A folder of static files with `index.json` and `packages/` |
| marketplace server | 마켓 서버 | The server in this repository's Docker image, `keyring-market serve` |
| official repository | 공식 저장소 | The marketplace repository the app lists by default |
| package | 패키지 | One widget, theme or language |
| version (of a package) | 판 | One `<scope>/<name>/<version>/` folder. It does not change after it is published |
| version (of software) | 버전 | A version of Keyring Notes, Node.js or pnpm |
| manifest | 매니페스트 | `keyring-package.json`, which describes a package version |
| index | 목록 | `index.json`, the list of every package version and its files |
| display field | 표시 필드 | Name, description, author or license shown in the app |
| message key | 메시지 키 | The name of one translated text of a widget |
| checksum | 체크섬 | The SHA-256 of a file, written in `index.json` |
| static host | 정적 호스트 | A web host that serves files as they are |
| reverse proxy | 리버스 프록시 | The server in front of the marketplace server that adds HTTPS |
| classic builder | 옛 빌더 | The Docker builder used without BuildKit |
| operator | 운영자 | A person who runs a server |
