const test = require("node:test");
const assert = require("node:assert");
const { slug } = require("./slug.js");

test("makes a slug", () => assert.equal(slug("Hello, World!"), "hello-world"));
