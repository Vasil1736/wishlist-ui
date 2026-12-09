
module.exports = {
    root: true,
    env: {
        browser: true,
        node: true,
        es2022: true
    },
    extends: [
        "eslint:recommended",
        "plugin:vue/vue3-recommended"
    ],
    parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        parser: require("@typescript-eslint/parser")
    },
    rules: {
    "no-unused-vars": "warn",
    "vue/multi-word-component-names": "off"
}
};
