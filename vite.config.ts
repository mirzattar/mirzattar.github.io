import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { globSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const pagesRoot = resolve(import.meta.dirname, 'src/pages')
const inputs = globSync('**/*.html', { cwd: pagesRoot }).map(file =>
	resolve(pagesRoot, file)
)

console.debug(`Inputs:\n${ JSON.stringify(inputs, undefined, 4) }`)

// https://vite.dev/config/
export default defineConfig({
	server: {
		forwardConsole: {
			unhandledErrors: true,
			logLevels: [ 'debug', 'info', 'log', 'warn', 'error' ]
		}
	},
	root: pagesRoot,
	publicDir: resolve(import.meta.dirname, 'public'),
	appType: 'mpa',
	devtools: {
		// Remove this `apply` property to enable devtools for build as well
		apply: 'serve',
	},
	plugins: [
		react(),
		babel({ presets: [ reactCompilerPreset() ] })
	],
	build: {
		assetsInlineLimit: 0,
		outDir: "../../dist",
		emptyOutDir: true,
		rolldownOptions: {
			input: inputs.length ? inputs : undefined,
			devtools: {
				mode: 'full'
			}
		}
	},
	resolve: {
		alias: {
			'@': resolve(import.meta.dirname, 'src')
		}
	}
})
