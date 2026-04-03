// Schema index — import this in your sanity.config.ts
import post from './post'
import author from './author'
import category from './category'
import blockContent from './blockContent'
import seo from './seo'
import siteSettings from './siteSettings'
import labProject from './labProject'

export const schemaTypes = [
  // Documents
  post,
  author,
  category,
  siteSettings,
  labProject,
  // Objects
  blockContent,
  seo,
]
