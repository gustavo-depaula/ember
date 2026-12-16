// What the relay serves at GET /announcements, as the admin desk writes it.

export type AnnouncementLanguage = 'pt-BR' | 'en-US'

export type Copy = { title: string; body: string; action?: string }

export type ProgramState = 'not-joined' | 'joined' | 'finished'

export type Audience = {
  languages?: AnnouncementLanguage[]
  platforms?: ('ios' | 'android')[]
  // The app's x.y.z version, at least.
  minVersion?: string
  program?: { practice: string; state: ProgramState }
  plan?: { practice: string; has: boolean }
}

export type Announcement = {
  id: string
  priority: number
  startsAt?: number
  endsAt?: number
  content: Partial<Record<AnnouncementLanguage, Copy>>
  image?: string
  // The expo-router path the action opens.
  route?: string
  audience: Audience
}
