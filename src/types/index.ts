export type ProductType = 'saas' | 'consumer' | 'marketplace' | 'ecommerce' | ''
export type Segment     = 'student' | 'freelancer' | 'smb' | 'enterprise' | ''
export type Billing     = 'monthly' | 'annual' | ''

export interface SimulatorState {
  productType: ProductType
  segment:     Segment
  billing:     Billing
  priceUSD:    number
  productName: string
}

export interface PricingResult {
  inr:        number
  mid:        number
  lo:         number
  hi:         number
  annualPlan: number
  lift:       number
  churnRisk:  string
  conf:       number
}

export interface PersonaData {
  name:      string
  role:      string
  city:      string
  emoji:     string
  bgLight:   string
  reactions: Record<string, string>
  sentiment: Record<string, string>
}
