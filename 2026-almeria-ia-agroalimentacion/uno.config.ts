import { defineConfig, presetIcons } from 'unocss'
import { loadNodeIcon } from '@iconify/utils/lib/loader/node-loader'

// Resolve the collections used by Slidev from the installed Iconify packages.
const localIcons = (collection: string) => (name: string) => loadNodeIcon(collection, name)

export default defineConfig({
  presets: [
    presetIcons({
      collections: {
        carbon: localIcons('carbon'),
        ph: localIcons('ph'),
        'svg-spinners': localIcons('svg-spinners'),
      },
    }),
  ],
  content: { filesystem: ['node_modules/@slidev/client/{internals,pages,layouts}/**/*.vue'] },
})
