/**
 * Summary presentation data for the featured coin overview widget.
 */
export interface CoinOverviewData {
   id: string
   name: string
   symbol: string
   imageUrl: string
   formattedPrice: string
}

/**
 * Trending coin entry returned by the CoinGecko trending endpoint.
 */
export interface TrendingCoin {
   item: {
      id: string
      name: string
      symbol: string
      market_cap_rank: number
      thumb: string
      large: string
      data: {
         price: number
         price_change_percentage_24h: {
            usd: number
         }
      }
   }
}

/**
 * Search result coin entry returned by the CoinGecko search endpoint.
 */
export interface SearchCoin {
   id: string
   name: string
   symbol: string
   market_cap_rank: number | null
   thumb: string
   large: string
   data: {
      price?: number
      price_change_percentage_24h: number
   }
}
