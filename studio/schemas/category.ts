import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'category',
  title: 'Category',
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
      options: { source: 'title' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'color',
      title: 'Accent Color',
      type: 'string',
      description: 'Hex color for category badges (e.g. #3B82F6)',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first in navigation',
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
})

/**
 * SEED DATA — Create these categories in Sanity Studio after deploying:
 *
 * 1. AI Marketing Stack     | #3B82F6 (blue)   | "Building your personal AI team — assistants, MCPs, and the tools that connect them"
 * 2. Automation Systems      | #10B981 (green)  | "Reporting, backstops, retros, and issue tracking that run without you"
 * 3. Strategic Frameworks    | #8B5CF6 (purple) | "Highest point of impact, escalation, and preserving the human elements"
 * 4. Brand Intelligence      | #F59E0B (amber)  | "Brand bots, messaging strategy, voice of customer, and USP tracking"
 * 5. Customer Intelligence   | #EC4899 (pink)   | "Auto-generated interviews, journey mapping, golden paths, and customer profiles"
 * 6. Competitive Intel       | #6366F1 (indigo) | "Competitor tracking, market monitoring, and eCom business intelligence"
 */
