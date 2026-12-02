export default {
  '*.{js,mjs,ts,tsx}': ['eslint --fix', 'prettier --write'],
  '*.{ts,tsx}': () => 'tsc --noEmit',
  '*.{json,md,css,yaml}': 'prettier --write',
};
