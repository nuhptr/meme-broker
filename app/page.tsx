import Image from "next/image"
import Link from "next/link"

import type { DataTableColumn, TrendingCoin } from "@/models"
import { getHomeViewModel } from "@/viewmodels/home.viewmodel"
import CoinOverview from "@/views/coins/coin-overview"
import DataTable from "@/views/components/data-table"

const trendingColumns: DataTableColumn<TrendingCoin>[] = [
   {
      header: "Name",
      cellClassName: "name-cell",
      cell: (coin) => {
         const { item } = coin
         return (
            <Link href={`/coins/${item.id}`}>
               <Image src={item.large} alt={item.name} width={36} height={36} />
               <p>{item.name}</p>
            </Link>
         )
      },
   },
   {
      header: "Price",
      cellClassName: "price-cell",
      cell: (coin) => `$${coin.item.data.price.toLocaleString()}`,
   },
]

/**
 * Home route composition root binding `getHomeViewModel` to dashboard views.
 */
export default function HomePage() {
   const { coinOverview, trendingCoins } = getHomeViewModel()

   return (
      <main className="main-container">
         <section className="home-grid">
            <CoinOverview coin={coinOverview} />

            <div className="trending-coins">
               <h4>Trending Coins</h4>
               <DataTable
                  columns={trendingColumns}
                  data={trendingCoins}
                  rowKey={(coin) => coin.item.id}
                  tableClassName="trending-coins-table"
               />
            </div>
         </section>

         <section className="w-full mt-7 space-y-4">
            <p>Categories</p>
         </section>
      </main>
   )
}
