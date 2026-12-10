export default function manifest() {
  return {
    name: 'StudyShelf',
    short_name: 'StudyShelf',
    description: 'Study resources, textbook information, original solved exercises and exam preparation guides.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#1d4ed8',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
