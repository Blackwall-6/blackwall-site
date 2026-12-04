export interface TabContent {
  title: string
  intro: string
  sections: Section[]
}

export interface Section {
  id: string
  heading: string
  paragraphs: string[]
  code?: string
}

export interface SiteData {
  tabs: Record<'simple' | 'advanced' | 'ranking', TabContent>
  languages: Record<'pt' | 'en', LanguageStrings>
}

export interface LanguageStrings {
  simpleTab: string
  advancedTab: string
  rankingTab: string
  languageToggle: string
  projectName: string
  projectTagline: string
}
