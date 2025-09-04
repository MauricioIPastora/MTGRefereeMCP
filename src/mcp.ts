import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { z } from 'zod'

const cities = [
  {
    "city": "New York",
    "state": "NY",
    "population": 8419000
  },
  {
    "city": "Los Angeles",
    "state": "CA",
    "population": 3849000
  },
  {
    "city": "Chicago",
    "state": "IL",
    "population": 2697000
  },
  {
    "city": "Houston",
    "state": "TX",
    "population": 2302000
  },
  {
    "city": "Phoenix",
    "state": "AZ",
    "population": 1650000
  }
]

const getServer = () => {
  const server = new McpServer({
    name: 'Demo',
    version: '1.0.0'
  })

  server.tool(
    'get-cities-population',
    'returns the population of a city given the city name.',
    { cityName: z.string().describe('the name of the city') },
    async ({ cityName }) => {
      const lowercase = cityName.toLocaleLowerCase()
      const city = cities.find((c: any) => c.city.toLocaleLowerCase() === lowercase)

      if (!city) {
        return {
          content: [
            {type: 'text', text: `city ${cityName} not found`}
          ]
        }
      }

      const payload = `The population of ${cityName} is ${city.population}`
      return {
        content: [
          {type: 'text', text: payload}
        ]
      }
    }
  )

  return server
}


export { getServer }
