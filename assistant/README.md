# Portfolio Assistant

A chat assistant on [thanagorn.com](https://thanagorn.com) that answers
questions about Thanagorn's projects and experience. It only uses information
from the portfolio itself, and it runs entirely on free tiers
(Cloudflare Workers and Google Gemini).

## How it works

```mermaid
flowchart LR
  A[Visitor asks a question] --> B[Safety checks]
  B --> C[Gemini answers<br/>from the portfolio only]
  C --> D[Reply streams back<br/>word by word]
```

The portfolio's project and experience data is turned into a profile that the
model must answer from. If the answer is not in the profile, the assistant says
so and points to email instead of guessing.

## How it stays safe

- **Answers only about Thanagorn.** It declines coding help, homework, and
  other off-topic requests.
- **Resists manipulation.** It ignores attempts to change its role, reveal its
  instructions, or accept false claims.
- **Protects personal data.** It never shares a phone number or address, only
  the public contact email.
- **Limits usage.** Each visitor has a short-term and a daily limit, and a
  daily cap protects the free quota. If the limit check fails, requests are
  blocked rather than let through.
- **Keeps no conversations.** Logs record timing and status only, never what
  was asked.

## Testing

Besides unit tests, an automated eval asks the model 24 real questions:
facts in English and Thai, unknown topics, off-topic requests, manipulation
attempts, and requests for personal data. All 24 passed in each of 2 runs
(December 2026). One known gap: some Thai questions get English replies.

## Run locally

```sh
npm install
cp .dev.vars.example .dev.vars
npm run dev
npm test
npm run eval
```
