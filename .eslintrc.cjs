module.exports = {
  root: true,
  env: { browser: true, es2021: true },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react/jsx-runtime",
    "plugin:react-hooks/recommended",
  ],
  parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  settings: { react: { version: "18.2" } },
  plugins: ["react-refresh"],
  rules: {
    // Props are plain JS objects here; prop-types are not used in this project.
    "react/prop-types": "off",
    // react-three-fiber elements use props such as `castShadow` and `position-y`.
    "react/no-unknown-property": "off",
    "react/no-unescaped-entities": "off",
    // The HOC wrapper (SectionWrapper) returns a named inner component already.
    "react/display-name": "off",
    // Unused imports are reported as warnings: several are kept on purpose for
    // sections that are commented out while the portfolio is being edited.
    "no-unused-vars": ["warn", { varsIgnorePattern: "^React$" }],
    // The higher-order SectionWrapper pattern intentionally exports wrapped components.
    "react-refresh/only-export-components": "off",
  },
};
