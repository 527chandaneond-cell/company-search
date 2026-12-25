// One place for status colours: badge, card edge and dropdown all read from here.
export const STATUS_STYLES = {
  Active: {
    edge: 'border-l-emerald-500',
    gloss: 'from-emerald-600 to-emerald-800 text-white',
  },
  Amalgamated: {
    edge: 'border-l-blue-500',
    gloss: 'from-blue-600 to-blue-800 text-white',
  },
  'Under Liquidation': {
    edge: 'border-l-yellow-400',
    // Bright yellow needs dark text to stay readable.
    gloss: 'from-yellow-300 to-yellow-400 text-yellow-950',
  },
  'Strike Off': {
    edge: 'border-l-red-500',
    gloss: 'from-red-600 to-red-800 text-white',
  },
}
