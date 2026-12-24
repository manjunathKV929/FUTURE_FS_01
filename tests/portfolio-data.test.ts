import assert from "node:assert/strict";
import test from "node:test";
import {
  NAV_ITEMS,
  PROJECTS,
  SITE_CONFIG,
  SKILL_CATEGORIES,
} from "../src/data/portfolio.ts";

test("navigation preserves exact required section order", () => {
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.label),
    ["Services", "Projects", "About Me", "Contact", "Skills"]
  );
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.href),
    ["#services", "#projects", "#about", "#contact", "#skills"]
  );
});

test("site config reflects verified identity", () => {
  assert.equal(SITE_CONFIG.name, "Manjunath Krishnanand Vernekar");
  assert.equal(SITE_CONFIG.brand, "Code With Manjunath");
  assert.equal(SITE_CONFIG.title, "Full Stack Web Developer");
});

test("projects and skills structures are valid and non-empty", () => {
  assert.ok(PROJECTS.length >= 1);
  for (const project of PROJECTS) {
    assert.ok(project.name.length > 0);
    assert.ok(project.problem.length > 0);
    assert.ok(project.contribution.length > 0);
    assert.ok(project.techStack.length > 0);
  }

  assert.deepEqual(
    SKILL_CATEGORIES.map((category) => category.title),
    [
      "Programming Languages",
      "Frontend Development",
      "Backend Development",
      "Databases",
      "Developer Tools",
      "Core Computer Science Concepts",
    ]
  );
});
