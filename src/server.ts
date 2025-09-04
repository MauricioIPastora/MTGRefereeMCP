import express from 'express'
import turbo from '@turbo360/turbo-sdk'
import main from './routes/main.js'
import mcp from './routes/mcproute.js'

const app = express()

// optional configuration. remove if full customization preferred.
turbo.configureApp(app, {
  viewEngine: 'mustache', // mustache, ejs
  views: 'views',
  static: 'public',
})

app.use('/', main)
app.use('/mcp', mcp)

export default app
