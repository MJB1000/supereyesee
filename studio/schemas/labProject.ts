import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'labProject',
  title: 'Lab Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Prototype URL',
      type: 'url',
      description: 'Link to the live prototype or demo',
    }),
    defineField({
      name: 'previewEnabled',
      title: 'Enable Live Preview',
      type: 'boolean',
      description: 'Show an embedded live preview in a lightbox when clicked. Only works if the URL allows iframe embedding.',
      initialValue: false,
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Live', value: 'live'},
          {title: 'Work in Progress', value: 'wip'},
          {title: 'Archived', value: 'archived'},
        ],
        layout: 'radio',
      },
      initialValue: 'wip',
    }),
    defineField({
      name: 'techStack',
      title: 'Tech Stack',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description: 'Technologies used (e.g. React, Sanity, Python)',
    }),
    defineField({
      name: 'thumbnail',
      title: 'Thumbnail',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'displayOrder',
      by: [{field: 'displayOrder', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      status: 'status',
      media: 'thumbnail',
    },
    prepare({title, status, media}) {
      const statusEmoji = status === 'live' ? '🟢' : status === 'wip' ? '🟡' : '⚫'
      return {
        title: title,
        subtitle: statusEmoji + ' ' + (status || 'no status'),
        media: media,
      }
    },
  },
})
