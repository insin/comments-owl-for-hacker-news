export default {
  archiveName: 'comments_owl_for_hacker_news',
  files: [
    'LICENSE',
    'NOTICE',
    '_locales/*/messages.json',
    'background.js',
    'browser_action.html',
    'content.js',
    'icons/icon16.png',
    'icons/icon32.png',
    'icons/icon48.png',
    'icons/icon64.png',
    'icons/icon96.png',
    'icons/icon128.png',
    'manifest.json',
    'options.css',
    'options.html',
    'options.js',
    'routes.js',
    'settings.js',
    'storage.js',
    'style.css',
  ],
  publish: {
    apple: {
      appId: '6451333500',
      locales: ['en'],
    },
    chrome: {
      extensionId: 'kpoggabejgbenjahggloahnnaolmfock',
    },
    edge: {
      productId: '786b7e7a-c0ca-4cf8-be99-249f5158c840',
    },
  },
}
