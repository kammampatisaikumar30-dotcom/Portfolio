import { copyFile, mkdir, readdir } from 'node:fs/promises'
import { build, loadEnv } from 'vite'
import { readFile } from 'node:fs/promises'

// Browser-visible EmailJS identifiers only. Prefer configured Vercel values.
const defaults = JSON.parse(await readFile(new URL('./emailjs-public.json', import.meta.url), 'utf8'))
const configured = loadEnv('production', process.cwd(), 'VITE_EMAILJS_')
for (const [name, fallback] of Object.entries(defaults)) {
  process.env[name] = configured[name]?.trim() || fallback
}

// Let Vite bundle imported assets. Only copy files referenced by public URL.
await build({ base: '/', build: { copyPublicDir: false } })
await copyFile('public/Saikumar_SDE1.pdf', 'dist/Saikumar_SDE1.pdf')
for (const [folder, extension] of [['certs', '.png'], ['logos', '.svg'], ['projects', '.jpg']]) {
  await mkdir('dist/' + folder, { recursive: true })
  for (const file of await readdir('public/' + folder)) {
    if (file.endsWith(extension)) {
      await copyFile(`public/${folder}/${file}`, `dist/${folder}/${file}`)
    }
  }
}
