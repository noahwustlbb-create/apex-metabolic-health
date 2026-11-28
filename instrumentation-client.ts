import { startAttribution } from '@/lib/attribution'

// First-party click ids only. Google, DoubleClick, LeadConnector and PostHog
// wait for an accepted cookie choice (components/ConsentBanner).
if (typeof window !== 'undefined') startAttribution()
