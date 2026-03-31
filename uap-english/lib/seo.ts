import { Metadata } from 'next'

interface SEOMetadataProps {
  title: string
  description: string
  keywords?: string
  url?: string
  image?: string
}

export function generateMetadata({
  title,
  description,
  keywords,
  url,
  image
}: SEOMetadataProps): Metadata {
  const resolvedTitle = 'Dept. of English | UAP'
  return {
    title: resolvedTitle,
    description,
    keywords,
    openGraph: {
      title: resolvedTitle,
      description,
      url,
      images: image ? [{ url: image }] : undefined,
      type: 'website',
      siteName: 'Dept. of English | UAP'
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description,
      images: image ? [image] : undefined
    },
    alternates: {
      canonical: url
    }
  }
}

interface BreadcrumbItem {
  name: string
  url: string
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  }
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Department of English - University of Asia Pacific',
    alternateName: 'Dept. of English | UAP',
    url: 'https://uap-bd.edu',
    logo: 'https://uap-bd.edu/images/logo.png',
    description: 'Department of English at University of Asia Pacific (UAP).',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'House # 73, Road # 5A',
      addressLocality: 'Dhanmondi',
      addressRegion: 'Dhaka',
      postalCode: '1205',
      addressCountry: 'BD'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+880-2-9664091',
      contactType: 'customer service'
    },
    sameAs: [
      'https://www.facebook.com/UAPBDDhaka/',
      'https://www.linkedin.com/school/university-of-asia-pacific',
      'https://twitter.com/uapbd'
    ],
    foundingDate: '2010',
    numberOfEmployees: '50-100',
    areaServed: 'Bangladesh',
    knowsAbout: [
      'English Literature',
      'Linguistics',
      'Applied Linguistics',
      'English Language Teaching',
      'Writing Studies',
      'Cultural Studies'
    ]
  }
}

interface ArticleSchemaProps {
  title: string
  description: string
  author: string
  datePublished: string
  dateModified?: string
  image?: string
  url: string
}

export function generateArticleSchema({
  title,
  description,
  author,
  datePublished,
  dateModified,
  image,
  url
}: ArticleSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    author: {
      '@type': 'Person',
      name: author
    },
    publisher: {
      '@type': 'Organization',
      name: 'Dept. of English | UAP',
      logo: {
        '@type': 'ImageObject',
        url: 'https://uap-bd.edu/images/logo.png'
      }
    },
    datePublished,
    dateModified: dateModified || datePublished,
    image: image ? {
      '@type': 'ImageObject',
      url: image
    } : undefined,
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url
    }
  }
}

interface PersonSchemaProps {
  name: string
  jobTitle: string
  description: string
  email: string
  image?: string
  url: string
  affiliation: string
}

export function generatePersonSchema({
  name,
  jobTitle,
  description,
  email,
  image,
  url,
  affiliation
}: PersonSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle,
    description,
    email,
    image,
    url,
    affiliation: {
      '@type': 'Organization',
      name: affiliation
    },
    worksFor: {
      '@type': 'Organization',
      name: 'University of Asia Pacific',
      department: 'Department of English'
    }
  }
}

interface FAQSchemaProps {
  questions: Array<{
    question: string
    answer: string
  }>
}

export function generateFAQSchema({ questions }: FAQSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer
      }
    }))
  }
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Dept. of English | UAP',
    url: 'https://uap-bd.edu',
    description: 'Department of English at University of Asia Pacific (UAP).',
    publisher: {
      '@type': 'Organization',
      name: 'University of Asia Pacific'
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://uap-bd.edu/search?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  }
}
