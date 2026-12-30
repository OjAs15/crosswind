// Serve the shipped media directly in development. Never copy or empty it.
export default ({command}) => ({
  publicDir: command === 'serve' ? '../dist/media' : false,
  build: {outDir:'../dist', emptyOutDir:false, copyPublicDir:false}
})
