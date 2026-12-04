import Image from "next/image"

import type { CoinOverviewData } from "@/models"

interface CoinOverviewProps {
   coin: CoinOverviewData
}

/**
 * Presentational view displaying the primary coin overview summary.
 */
const CoinOverview = ({ coin }: CoinOverviewProps) => {
   return (
      <div className="coin-overview">
         <div className="header">
            <Image src={coin.imageUrl} alt={`${coin.name} overview`} width={56} height={56} />
            <div className="info">
               <p>
                  {coin.name} / {coin.symbol}
               </p>
               <h1>{coin.formattedPrice}</h1>
            </div>
         </div>
      </div>
   )
}

export default CoinOverview
