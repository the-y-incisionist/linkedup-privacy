# LinkedUp Actions API

Minimal OpenAPI spec for importing as a GPT Action.
- Edit `servers:` to point at your API.
- Add real endpoints under `paths:` with request/response schemas.
- Lint locally: `npm ci && npm run lint:openapi`

## Import into GPT Builder
Actions → **Add action** → **Import from OpenAPI** → select `openapi.yaml`.
Set **Authorization** type to **Bearer** and provide a test key.
