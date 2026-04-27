import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'zm52o83c',
    dataset: 'production'
  },
  deployment: {
    appId: 'vrkbs46oz6is1f3lzidcbmzp',
    autoUpdates: true,
  },
})
