import App from '../App'

export default function HomePage() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Abdul Rahman',
    jobTitle: 'SEO Specialist',
    knowsAbout: [
      'Search Engine Optimization',
      'Technical SEO',
      'Local SEO',
      'AEO',
      'GEO',
      'Digital Marketing',
      'WordPress Development',
    ],
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Abdul Rahman',
    description: 'SEO, digital marketing and WordPress development portfolio.',
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <App />
    </>
  )
}
