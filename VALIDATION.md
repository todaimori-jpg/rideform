# Validation

- Node geometry/export tests: passed (four tests).
- JavaScript syntax checks: passed for app.js and sw.js.
- Actual browser video processing, touch gestures, offline caching, iPhone Safari, and KILN import: not yet verified. Automated browser testing could not run because the environment had no usable Chromium binary and the browser download was denied.
- A generated H.264 test clip and browser test script were prepared outside the repository; no user video or test media is shipped.

Before a field session, use a short clip and confirm that its exported PLY loads in your version of KILN. Save the study before closing the app.
