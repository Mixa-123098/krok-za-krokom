// Pravidlá závislostí medzi modulmi:
//   app      smie importovať všetko, ale app neimportuje nikto
//   features smú importovať shared, data a iné features (len cez ich index.ts)
//   shared, data neimportujú features ani app
import tseslint from 'typescript-eslint'

const noApp = {
  regex: '(^|/)app(/|$)',
  message: 'Modul app smie importovať všetko, ale app nesmie importovať nikto.',
}
const noFeatures = {
  regex: '(^|/)features(/|$)',
  message: 'shared a data nesmú závisieť od features.',
}
const noDeepFeatureImport = {
  regex: 'features/[^/]+/',
  message: 'Iný feature importujte len cez jeho index: @/features/<nazov>.',
}
const noLeavingFolder = {
  regex: '^\\.\\./',
  message: 'Mimo vlastného priečinka importujte cez alias @/…',
}

const restrict = (...patterns) => ({
  'no-restricted-imports': ['error', { patterns }],
})

export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**'] },
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { parser: tseslint.parser },
  },
  {
    files: ['src/app/**/*.{ts,tsx}'],
    rules: restrict(noDeepFeatureImport, noLeavingFolder),
  },
  {
    files: ['src/features/**/*.{ts,tsx}'],
    rules: restrict(noApp, noDeepFeatureImport, noLeavingFolder),
  },
  {
    files: ['src/shared/**/*.{ts,tsx}', 'src/data/**/*.{ts,tsx}'],
    rules: restrict(noApp, noFeatures, noLeavingFolder),
  },
)
