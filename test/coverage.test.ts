import { readFileSync, readdirSync } from 'node:fs'
import * as Buefy from 'buefy'
import { expect, it } from 'vitest'

const kebab = (name: string) => name.replace(/(?!^)([A-Z])/g, '-$1').toLowerCase()

const sources = readdirSync('app', { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.vue'))
  .map((file) => readFileSync(`app/${file}`, 'utf8'))
  .join('\n')

const isUsed = (name: string) =>
  new RegExp(`<(${name}|${kebab(name)})[\\s/>]`).test(sources)

const buefyComponents = Object.keys(Buefy).filter((name) => /^B[A-Z]/.test(name))

// NuxtClientFallback is left out: Nuxt 4.7 deprecates it in favor of NuxtErrorBoundary.
const nuxtComponents = [
  'ClientOnly', 'DevOnly', 'NuxtAnnouncer', 'NuxtErrorBoundary', 'NuxtImg',
  'NuxtIsland', 'NuxtLayout', 'NuxtLink', 'NuxtLoadingIndicator', 'NuxtPage', 'NuxtPicture',
  'NuxtRouteAnnouncer', 'NuxtTime', 'NuxtWelcome'
]

it('finds the Buefy components', () => {
  expect(buefyComponents.length).toBeGreaterThan(50)
})

it('shows every Buefy component', () => {
  expect(buefyComponents.filter((name) => !isUsed(name))).toEqual([])
})

// Buefy leaves BToast and BSnackbar out of its global registration.
it('has a type for every globally registered Buefy component', () => {
  const types = readFileSync('app/types/buefy.d.ts', 'utf8')
  expect(buefyComponents.filter((name) => !types.includes(` ${name}: `))).toEqual(['BSnackbar', 'BToast'])
})

it('shows every Nuxt component', () => {
  expect(nuxtComponents.filter((name) => !isUsed(name))).toEqual([])
})
