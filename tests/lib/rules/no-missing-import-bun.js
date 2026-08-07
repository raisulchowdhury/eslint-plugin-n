import path from "node:path"
import { RuleTester } from "../../test-helpers.js"
import rule from "../../../lib/rules/no-missing-import.js"

const fixture = name =>
    path.resolve(import.meta.dirname, "../../fixtures/no-missing", name)

new RuleTester({
    languageOptions: { sourceType: "module" },
}).run("no-missing-import (Bun allowModules)", rule, {
    valid: [
        {
            filename: fixture("test.js"),
            code: "import test from 'bun:test';",
            options: [{ allowModules: ["bun:test"] }],
        },
        {
            filename: fixture("test.js"),
            code: "import sqlite from 'bun:sqlite';",
            options: [{ allowModules: ["bun:sqlite"] }],
        },
    ],
    invalid: [],
})
