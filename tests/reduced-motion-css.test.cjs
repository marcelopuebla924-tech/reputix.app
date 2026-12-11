const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const cssPath = path.join(__dirname, "..", "styles.css");
const css = fs.readFileSync(cssPath, "utf8");

test("global stylesheet respects reduced-motion preferences", () => {
  const match = css.match(/@media\\s*\\(prefers-reduced-motion:\\s*reduce\\)\\s*\\{([\\s\\S]*?)\\n\\}/);
  assert.ok(match, "styles.css must define a global reduced-motion media query");
  assert.match(match[1], /animation-duration:\\s*0\\.01ms\\s*!important/);
  assert.match(match[1], /animation-iteration-count:\\s*1\\s*!important/);
  assert.match(match[1], /transition-duration:\\s*0\\.01ms\\s*!important/);
  assert.match(match[1], /scroll-behavior:\\s*auto\\s*!important/);
});
