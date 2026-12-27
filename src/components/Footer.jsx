const heroCredit = {
  author: 'The Urban Botanist Images',
  url: 'https://www.flickr.com/photos/193653073@N07/51441523787',
}

// Footer: names the photographers, as the licence of the photos asks.
function Footer({ products }) {
  const credits = [heroCredit, ...products.flatMap((product) => product.credit ?? [])]

  return (
    <footer className="footer">
      <p>
        Photos:{' '}
        {credits.map(({ author, url }, index) => (
          <span key={url}>
            {index > 0 && ', '}
            <a href={url}>{author}</a>
          </span>
        ))}
        . Cropped, used under <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.
      </p>
    </footer>
  )
}

export default Footer
