import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas'

// Custom desk structure to handle the Site Settings singleton
const deskStructure = (S: any) =>
  S.list()
    .title('Content')
    .items([
      // Site Settings as a singleton (no "create new" option)
      S.listItem()
        .title('Site Settings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
        ),
      S.divider(),
      // Blog Posts
      S.documentTypeListItem('post').title('Blog Posts'),
      S.documentTypeListItem('author').title('Authors'),
      S.documentTypeListItem('category').title('Categories'),
      S.divider(),
      // Labs
      S.documentTypeListItem('labProject').title('Labs'),
    ])

export default defineConfig({
  name: 'supereyesee',
  title: 'Super Eye See',
  projectId: 'qs95bq7w',
  dataset: 'production',
  plugins: [
    structureTool({ structure: deskStructure }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
})
