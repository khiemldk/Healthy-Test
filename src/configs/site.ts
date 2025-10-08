import { envConfig } from '@/utils'

export type SiteConfig = typeof siteConfig

export const siteConfig = {
  title: 'Healthy',
  description: 'Healthy',
  keywords: 'Healthy',
  url: envConfig.APP_URL || 'http://localhost:3000',
  ogImage: `${envConfig.APP_URL + '/imgs/og-image.jpg'}`,
}
