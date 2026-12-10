
import { useEffect, useState } from 'react'
import SectionHeading from './SectionHeading'

// Replace this with your actual Railway backend URL
const API_URL = "https://strapi-backend-production-a59fcfd2.up.railway.app";

function getPortfolioImages(items) {
  return items.flatMap((item, itemIndex) => {
    const portfolio = item.attributes || item
    const media = portfolio.folio
    const files = Array.isArray(media) ? media : media?.data || []

    return files.flatMap((file, fileIndex) => {
      const image = file.attributes || file

      if (typeof image.url !== 'string') return []

      return [{
        id: `${item.documentId || item.id || itemIndex}-${file.id || fileIndex}`,
        url: new URL(image.url, API_URL).href,
        alt: image.alternativeText || image.name || 'Portfolio image',
      }]
    })
  })
}

export default function Portfolio() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadPortfolio() {
      try {
        const response = await fetch(
          `${API_URL}/api/portfolios?populate=folio`,
          { signal: controller.signal }
        )

        if (!response.ok) {
          throw new Error(`Portfolio request failed (${response.status})`)
        }

        const result = await response.json()

        if (!Array.isArray(result.data)) {
          throw new Error('Invalid Portfolio API response')
        }

        setImages(getPortfolioImages(result.data))

      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message || 'Unable to load portfolio')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadPortfolio()

    return () => controller.abort()
  }, [])

  return (
    <section className="section" id="portfolio">
      <div className="container">

        <SectionHeading title="Portfolio" />

        {loading && (
          <p className="portfolio-status">
            Loading portfolio...
          </p>
        )}

        {error && (
          <p className="portfolio-status" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && images.length === 0 && (
          <p className="portfolio-status">
            No portfolio images available.
          </p>
        )}

        {images.length > 0 && (
          <div className="portfolio-grid">
            {images.map((image) => (
              <article className="portfolio-card" key={image.id}>
                <img
                  src={image.url}
                  alt={image.alt}
                />
              </article>
            ))}
          </div>
        )}

      </div>
    </section>
  )
}
