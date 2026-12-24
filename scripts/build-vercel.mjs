import { copyFile, mkdir, readdir } from 'node:fs/promises'
import { build } from 'vite'

// Let Vite bundle imported assets. Only copy files referenced by public URL.
await build({ base: '/', build: { copyPublicDir: false } })
await copyFile('public/Saikumar_SDE.pdf', 'dist/Saikumar_SDE.pdf')
for (const [folder, extension] of [['certs', '.png'], ['logos', '.svg'], ['projects', '.jpg']]) {
  await mkdir('dist/' + folder, { recursive: true })
  for (const file of await readdir('public/' + folder)) {
    if (file.endsWith(extension)) {
      await copyFile(`public/${folder}/${file}`, `dist/${folder}/${file}`)
    }
  }
}
