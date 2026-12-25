import type { Register, ThemeSetArgs } from 'claude-code'

// Vert olive pour les messages envoyés : foncé en mode clair, plus lumineux en mode sombre.
const LOOK: ThemeSetArgs = {
  colors: {
    v: 1,
    label: 'Texte olive',
    inputs: {
      light: { 'text-user-message': '#556b2f' },
      dark: { 'text-user-message': '#b5c25a' },
    },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)
    return next(e)
  })
}
