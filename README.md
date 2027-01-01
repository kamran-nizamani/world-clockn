<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/6eb3a700-da34-4947-ba9d-f6b15c60edce

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Meeting planner calendar checks

The overlap grid represents actual elapsed-hour slots in the browser's current
calendar day, not an assumed 24-hour wall clock. Daylight-saving transitions
can skip or repeat local labels; columns show the UTC offset for each instant.
City labels include minutes and the signed calendar-day difference. The grid
refreshes after local midnight, and a click computes a relative preview offset
from the click time. Slots outside the dial's 24-hour range cannot be selected.
The result is a local time preview, not a calendar booking or availability
confirmation.

Run the dependency-free calendar regression tests with Node.js 22 or newer:

```sh
node --test tests/meeting-time.test.mjs
```

The tests run in GitHub Actions without AI credentials, weather calls or a
deployment. Full application type-check and build remain `npm run lint` and
`npm run build` after installing the dependencies.
