const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  { ignores: ["dist/**"] },
  {
    files: ["src/**/*.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "JSXAttribute[name.name=/^(style|contentContainerStyle)$/] ObjectExpression",
          message:
            "Move style objects to the adjacent .styles.ts file and reference a named style or style function.",
        },
        {
          selector:
            "CallExpression[callee.object.name='StyleSheet'][callee.property.name='create']",
          message: "Define StyleSheet.create in the adjacent .styles.ts file.",
        },
      ],
    },
  },
]);
