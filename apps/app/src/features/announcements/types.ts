// What the relay serves at GET /announcements, as the admin desk writes it.

export type AnnouncementLanguage = 'pt-BR' | 'en-US'

export type Copy = { label?: string; title: string; body: string; action?: string }

// A program the announcement walks through by date: its nights counted from `startsOn` (a
// yyyy-mm-dd in the phone's own time zone), with a line for each.
export type AnnouncementProgram = {
  practice: string
  startsOn: string
  days: number
  nights?: Partial<Record<AnnouncementLanguage, string[]>>
}

// The card over Today, once; or a card at the head of Today's carousel for as long as it runs.
export type Placement = 'card' | 'carousel'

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
  placement: Placement
  priority: number
  startsAt?: number
  endsAt?: number
  content: Partial<Record<AnnouncementLanguage, Copy>>
  image?: string
  // The expo-router path the action opens.
  route?: string
  program?: AnnouncementProgram
  audience: Audience
}
