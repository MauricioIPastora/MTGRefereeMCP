import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { z } from 'zod'

const SCRYFALL_API_BASE = 'https://api.scryfall.com'
const USER_AGENT = 'MTGReferee/1.0'

const getServer = () => {
  const server = new McpServer({
    name: 'MTG Referee',
    version: '1.0.0'
  })

  server.registerResource(name, description, MimeType, )

  server.tool(
    'mtg-card-lookup',
    'Search for a Magic: The Gathering card by name or partial name. Uses fuzzy matching.',
    { 
      cardName: z.string().describe('The card name or partial name to search for')
    },
    async ({ cardName }) => {
      try {
        // Try fuzzy match first (best for complete/near-complete names)
        let url = `${SCRYFALL_API_BASE}/cards/named?fuzzy=${encodeURIComponent(cardName)}`
        let response = await fetch(url, {
          headers: {
            'User-Agent': USER_AGENT,
            'Accept': 'application/json'
          }
        })

        let card
        
        // If fuzzy match fails, try search (better for partial names)
        if (!response.ok) {
          url = `${SCRYFALL_API_BASE}/cards/search?q=${encodeURIComponent(cardName)}&unique=cards&order=name`
          response = await fetch(url, {
            headers: {
              'User-Agent': USER_AGENT,
              'Accept': 'application/json'
            }
          })
          
          if (!response.ok) {
            return {
              content: [
                { type: 'text', text: `Card "${cardName}" not found.` }
              ]
            }
          }
          
          const data = await response.json()
          if (!data.data || data.data.length === 0) {
            return {
              content: [
                { type: 'text', text: `Card "${cardName}" not found.` }
              ]
            }
          }
          
          // Return the first match from search results
          card = data.data[0]
        } else {
          card = await response.json()
        }
        
        const cardInfo = [
          `**${card.name}**`,
          `Mana Cost: ${card.mana_cost || 'N/A'}`,
          `Type: ${card.type_line}`,
          `Oracle Text: ${card.oracle_text || 'No rules text'}`,
          card.power && card.toughness ? `Power/Toughness: ${card.power}/${card.toughness}` : '',
          card.loyalty ? `Loyalty: ${card.loyalty}` : '',
          `Rarity: ${card.rarity}`,
          card.prices?.usd ? `Price: $${card.prices.usd}` : '',
          `Set: ${card.set_name}`,
          `Scryfall: ${card.scryfall_uri}`
        ].filter(Boolean).join('\n')

        return {
          content: [
            { type: 'text', text: cardInfo }
          ]
        }
      } catch (error) {
        return {
          content: [
            { type: 'text', text: `Error: ${error instanceof Error ? error.message : 'Unknown error'}` }
          ]
        }
      }
    }
  )

  return server
}


export { getServer }
