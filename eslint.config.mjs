import withNuxt from './.nuxt/eslint.config.mjs'

// Nuxt pages conventionally call definePageMeta() before their imports;
// import/first would flag every page, so it is disabled project-wide.
export default withNuxt({
  rules: {
    'import/first': 'off',
  },
})
