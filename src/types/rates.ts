export type CurrencyCode = 'USD' | 'EUR'

export interface CurrencyOption {
  code: CurrencyCode
  label: string
  icon: string
}

export interface BankRate {
  bank: string
  mark: string
  logoTone: 'green' | 'yellow' | 'blue' | 'red' | 'navy' | 'black' | 'cyan' | 'pink'
  rating: string
  buy: string
  sell: string
  updatedAt: string
}

export interface FeatureItem {
  icon: string
  title: string
  text: string
}
