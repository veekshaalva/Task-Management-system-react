import test from "node:test";
import assert from "node:assert/strict";

test("adds a task item to todo list state", () => {
  const tasks = [];
  const updated = [...tasks, { id: 1, text: "Finish CI Lab", priority: "High", completed: false }];
  assert.equal(updated.length, 1);
  assert.equal(updated[0].priority, "High");
});