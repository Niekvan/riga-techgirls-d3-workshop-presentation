import type { SlidevTheme } from '@slidev/types'
import './styles.css'

export default {
  name: 'riga-techgirls',
  layouts: {
    default: () => import('./layouts/default.vue'),
    cover: () => import('./layouts/cover.vue'),
  },
} as SlidevTheme
