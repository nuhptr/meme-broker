/**
 * Generic query parameter map for API requests.
 */
export type QueryParams = Record<string, string | number | boolean | undefined>

/**
 * Navigation link item rendered in the global header.
 */
export interface NavItem {
   href: string
   label: string
   isHome?: boolean
}

/**
 * Liquidity pool metadata associated with a token.
 */
export interface PoolData {
   id: string
   address: string
   name: string
   network: string
}
