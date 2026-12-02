import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Enforcement rules from gym-app-docs/09-component-architecture.md section 9.
const features = ["members", "payments", "membership-plans", "attendance", "staff", "dashboard", "exercises", "workout-plans", "diet-plans", "announcements", "activity-log", "data-requests", "settings", "member-home", "member-workout", "member-diet", "member-progress", "member-account", "member-tools", "auth"];

// Rule 5: features do not import each other (move shared code to components/common).
const featureIsolation = features.map((name) => ({
  files: [`src/features/${name}/**/*.{ts,tsx}`],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: features
          .filter((other) => other !== name)
          .map((other) => ({ group: [`@/features/${other}`, `@/features/${other}/*`], message: "Features must not import each other. Move shared code to components/common." })),
      },
    ],
  },
}));

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...featureIsolation,
  // Rule 4: layers only go downward. ui and common never import features or layouts.
  {
    files: ["src/components/ui/**/*.{ts,tsx}", "src/components/common/**/*.{ts,tsx}", "src/components/charts/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: [{ group: ["@/features/*", "@/components/layouts/*"], message: "Lower layers must not import higher layers." }] },
      ],
    },
  },
  {
    files: ["src/components/layouts/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [{ group: ["@/features/*"], message: "Layouts must not import features. Put shared types in src/types." }] }],
    },
  },
  // Sections 6 and 9: no hex colors, no dangerouslySetInnerHTML, no getSession(), file-size warning.
  {
    files: ["src/components/**/*.{ts,tsx}", "src/features/**/*.{ts,tsx}", "src/app/**/*.{ts,tsx}"],
    ignores: ["src/components/icons/**"],
    rules: {
      "react/no-danger": "error",
      "max-lines": ["warn", { max: 200, skipBlankLines: true, skipComments: true }],
      "no-restricted-syntax": [
        "error",
        { selector: "Literal[value=/#[0-9a-fA-F]{3,8}\\b/]", message: "No hex colors in components. Use tokens (see 05-design-system.md)." },
        { selector: "CallExpression[callee.property.name='getSession']", message: "getSession() is banned in server code. Use getClaims()." },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
