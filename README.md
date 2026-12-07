# KFC India – Playwright Smoke Framework (TypeScript, POM)

## Setup
```bash
npm install
npx playwright install chromium
cp .env.example .env      # set BASE_URL, TEST_PHONE (6XXXXXXXXX), TEST_OTP=3487
npm run smoke
npm run report
```

## Layout
- `pages/` Page Objects · `fixtures/` custom fixtures · `data/urls.ts` URL list (add a URL = add a row)
- `tests/setup/auth.setup.ts` logs in once via OTP → `playwright/.auth/user.json`
- `tests/smoke/*` guest + authenticated smoke · `seed.spec.ts` + `specs/` for AI agents

## Playwright MCP + Agents
```bash
# 1. Playwright MCP (any MCP client)
npx @playwright/mcp@latest
# Claude Code
claude mcp add playwright -- npx @playwright/mcp@latest
# 2. Agent definitions (planner / generator / healer)
npm run agents:vscode     # GitHub Copilot in VS Code
npm run agents:claude     # Claude Code
```
Then in chat: *"Use the planner agent with seed.spec.ts to plan smoke tests for login and every footer page → specs/"*,
then *"generator: create tests from specs/kfc-smoke-plan.md"*, and *"healer: fix failing tests"*.

## Notes
- Login locators are tolerant guesses; confirm them with MCP/codegen and tighten in `pages/LoginPage.ts`.
- Never commit `.env` or `playwright/.auth/`.
