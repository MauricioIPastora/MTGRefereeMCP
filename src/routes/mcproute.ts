import { Router } from 'express'
import { getServer } from '../mcp.js'
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js'

const router = Router()

router.get('/', (req, res, next) => {
  res.json({
    data: 'this is the mcp endpoint'
  })
})

router.post('/', async (req, res, next) => {
  try {
    const server = getServer()

    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined
    })

    res.on('close', () => {
      console.log('REQUEST CLOSED!')
      transport.close()
      server.close()
    })

    await server.connect(transport)
    await transport.handleRequest(req, res, req.body)
  } catch (error) {
    console.log('Error handling MCP request: ' + error)
    res.status(500).json({
      jsonrpc: '2.0',
      id: null,
      error: {
        code: -32603,
        message: 'Internal server error'
      }
    })
  }
})

export default router
