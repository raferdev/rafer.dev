import { create } from '@storybook/theming/create'

// "Folha viva": graphite ink on warm paper, matching src/app/_layout/global.css.
const paper = '#f1efea' // --paper (light), hsl(43 19% 93%)
const paperCard = '#f6f6f3' // --paper-card
const ink = '#2b2b2b' // --ink
const inkSubtle = '#575757' // --ink-subtle
const line = '#dfdbd3' // --line
const pen = '#3d3c38' // --pen

const brand = `
  <span style="display:inline-flex;align-items:center;gap:12px">
    <img src="./brand/github-avatar.jpg" alt="" width="40" height="40"
      style="width:40px;height:40px;border-radius:9999px;border:2px solid ${ink};transform:rotate(-3deg);object-fit:cover" />
    <span style="font-family:Caveat,cursive;font-size:30px;font-weight:700;line-height:1;color:${ink};transform:rotate(-2deg)">rafer.dev</span>
  </span>`

const shared = {
  colorPrimary: pen,
  colorSecondary: pen,
  appBorderColor: line,
  appBorderRadius: 6,
  textColor: ink,
  textMutedColor: inkSubtle,
  textInverseColor: paper,
  inputBg: paperCard,
  inputBorder: line,
  inputTextColor: ink,
  inputBorderRadius: 6,
  fontBase: 'var(--font-sans), Kalam, ui-rounded, system-ui, sans-serif',
  fontCode: 'var(--font-mono), "JetBrains Mono", ui-monospace, monospace',
}

// Manager UI: sidebar, toolbar and addon panel.
const raferdevTheme = create({
  base: 'light',
  ...shared,
  brandTitle: brand,
  brandUrl: 'https://rafer.dev',
  brandTarget: '_self',

  appBg: paper,
  appContentBg: paperCard,
  appPreviewBg: paper,
  barBg: paperCard,
  barTextColor: inkSubtle,
  barSelectedColor: ink,
  barHoverColor: ink,
  buttonBg: paperCard,
  buttonBorder: line,
  booleanBg: paper,
  booleanSelectedBg: paperCard,
  fontBase: 'Kalam, ui-rounded, system-ui, sans-serif',
  fontCode: '"JetBrains Mono", ui-monospace, monospace',
})

// Docs pages inside the preview iframe, where the site's font variables exist.
const paperDocsTheme = create({
  base: 'light',
  ...shared,
  appBg: paper,
  appContentBg: paperCard,
  appPreviewBg: 'transparent',
})

export default raferdevTheme
export { paperDocsTheme }
