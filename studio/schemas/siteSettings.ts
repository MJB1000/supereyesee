import { defineField, defineType } from 'sanity'

/**
 * Singleton document for global site settings.
 * Controls site name, tagline, default SEO, social links, and newsletter config.
 */
export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'siteName',
      title: 'Site Name',
      type: 'string',
      initialValue: 'Super Eye See',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      description: 'Short descriptor shown in the header or browser tab.',
      initialValue: 'Strategy for single-person marketing teams',
    }),
    defineField({
      name: 'description',
      title: 'Default Site Description',
      type: 'text',
      rows: 3,
      description: 'Used as the default meta description for pages without one.',
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
    }),
    defineField({
      name: 'ogImage',
      title: 'Default OG Image',
      type: 'image',
      description: 'Fallback Open Graph image for social sharing.',
    }),
    defineField({
      name: 'social',
      title: 'Social Links',
      type: 'object',
      fields: [
        defineField({ name: 'twitter', title: 'Twitter / X', type: 'url' }),
        defineField({ name: 'linkedin', title: 'LinkedIn', type: 'url' }),
        defineField({ name: 'beehiiv', title: 'Beehiiv Publication URL', type: 'url' }),
      ],
    }),
    defineField({
      name: 'newsletter',
      title: 'Newsletter',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Default CTA Heading',
          type: 'string',
          initialValue: 'Join the newsletter',
        }),
        defineField({
          name: 'body',
          title: 'Default CTA Body',
          type: 'text',
          rows: 2,
          initialValue: 'Practical strategies for solo marketing teams, delivered weekly.',
        }),
        defineField({
          name: 'beehiivPublicationId',
          title: 'Beehiiv Publication ID',
          type: 'string',
          description: 'Found in Beehiiv → Settings → Publication Info',
        }),
      ],
    }),
  ],
  // Singleton: prevent creating multiple settings documents
  __experimental_actions: ['update', 'publish'],
})
