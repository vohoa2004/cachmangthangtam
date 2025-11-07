export interface Media {
  type: "image" | "video"
  src: string
  caption: string
}

export interface Telegram {
  title: string
  date: string
  content: string
  mediaButton?: string
  media?: Media[]
}

export interface Scene {
  id: string
  title: string
  date: string
  telegrams: Telegram[]
  nextButtonLabel?: string
}
