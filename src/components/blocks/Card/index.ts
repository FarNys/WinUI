import { CardContent, CardRoot, CardTitle } from './Card'

export type { CardContentProps, CardProps, CardTitleProps } from './Card'

export const Card = Object.assign(CardRoot, {
  Title: CardTitle,
  Content: CardContent,
})
