// Turbo-360 entry point: defer to the transpiled TypeScript package
import turbo from '@turbo360/turbo-sdk'
import server from './build/server.js'

const entry = turbo.entry(() => server)
export { entry }
