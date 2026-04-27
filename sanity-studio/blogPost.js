// sanity-studio/schemas/blogPost.js
export default {
    name: 'blogPost',
    title: 'Blog Posts',
    type: 'document',
    fields: [
        {
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: Rule => Rule.required()
        },
        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96
            },
            validation: Rule => Rule.required()
        },
        {
            name: 'excerpt',
            title: 'Excerpt',
            type: 'text',
            rows: 3,
            description: 'Brief summary for blog listing (max 160 characters)',
            validation: Rule => Rule.max(160)
        },
        {
            name: 'content',
            title: 'Content',
            type: 'array',
            of: [
                { type: 'block' },
                {
                    type: 'image',
                    fields: [
                        {
                            name: 'caption',
                            title: 'Caption',
                            type: 'string'
                        },
                        {
                            name: 'alt',
                            title: 'Alt Text',
                            type: 'string'
                        }
                    ]
                },
                {
                    name: 'videoFile',
                    title: 'Video File',
                    type: 'file',
                    options: {
                        accept: 'video/*'
                    },
                    fields: [
                        {
                            name: 'caption',
                            title: 'Caption',
                            type: 'string'
                        }
                    ]
                },
                {
                    name: 'youtube',
                    title: 'YouTube / External Video URL',
                    type: 'object',
                    fields: [
                        {
                            name: 'url',
                            title: 'URL',
                            type: 'url'
                        }
                    ]
                }
            ]
        },
        {
            name: 'featuredImage',
            title: 'Featured Image',
            type: 'image',
            options: {
                hotspot: true
            },
            fields: [
                {
                    name: 'alt',
                    title: 'Alt Text',
                    type: 'string'
                }
            ]
        },
        {
            name: 'gallery',
            title: 'Image Gallery',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
            options: {
                layout: 'grid'
            }
        },
        {
            name: 'mainVideo',
            title: 'Main Video (Upload)',
            type: 'file',
            options: {
                accept: 'video/*'
            }
        },
        {
            name: 'videoUrl',
            title: 'Video URL (YouTube/Vimeo)',
            type: 'url'
        },
        {
            name: 'author',
            title: 'Author',
            type: 'string',
            initialValue: 'One Link Team'
        },
        {
            name: 'publishDate',
            title: 'Publish Date',
            type: 'datetime',
            validation: Rule => Rule.required()
        },
        {
            name: 'categories',
            title: 'Categories',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                list: [
                    { title: 'UAE Attestation', value: 'uae-attestation' },
                    { title: 'Saudi Arabia Attestation', value: 'saudi-arabia-attestation' },
                    { title: 'Apostille Services', value: 'apostille-services' },
                    { title: 'Educational Attestation', value: 'educational-attestation' },
                    { title: 'Qatar Attestation', value: 'qatar-attestation' },
                    { title: 'Oman Attestation', value: 'oman-attestation' },
                    { title: 'Bahrain Attestation', value: 'bahrain-attestation' },
                    { title: 'Tips & Guides', value: 'tips-guides' }
                ]
            }
        },
        {
            name: 'tags',
            title: 'Tags',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                layout: 'tags'
            }
        },
        {
            name: 'seoMetaTitle',
            title: 'SEO Meta Title',
            type: 'string',
            description: 'Appears in browser tab and search results'
        },
        {
            name: 'seoMetaDescription',
            title: 'SEO Meta Description',
            type: 'text',
            rows: 2,
            description: 'Appears in search results (max 160 characters)',
            validation: Rule => Rule.max(160)
        },
        {
            name: 'readTime',
            title: 'Read Time (minutes)',
            type: 'number',
            description: 'Estimated reading time'
        },
        {
            name: 'status',
            title: 'Status',
            type: 'string',
            options: {
                list: [
                    { title: 'Draft', value: 'draft' },
                    { title: 'Published', value: 'published' }
                ]
            },
            initialValue: 'draft'
        },
        {
            name: 'featured',
            title: 'Featured Post',
            type: 'boolean',
            description: 'Show on homepage featured section',
            initialValue: false
        }
    ],
    orderings: [
        {
            title: 'Publish Date, Newest',
            name: 'publishDateDesc',
            by: [{ field: 'publishDate', direction: 'desc' }]
        }
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'categories',
            media: 'featuredImage'
        }
    }
}