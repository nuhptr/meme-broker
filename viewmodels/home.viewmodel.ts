import type { CoinOverviewData, TrendingCoin } from "@/models"

/**
 * ViewModel data required by the Home dashboard view.
 */
export interface HomeViewModel {
   coinOverview: CoinOverviewData
   trendingCoins: TrendingCoin[]
}

const DEFAULT_COIN_OVERVIEW: CoinOverviewData = {
   id: "bitcoin",
   name: "Bitcoin",
   symbol: "BTC",
   imageUrl: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
   formattedPrice: "$89,113.00",
}

const DEFAULT_TRENDING_COINS: TrendingCoin[] = []

/**
 * Resolves presentation data for the Home dashboard view.
 */
export function getHomeViewModel(): HomeViewModel {
   return {
      coinOverview: DEFAULT_COIN_OVERVIEW,
      trendingCoins: DEFAULT_TRENDING_COINS,
   }
}
