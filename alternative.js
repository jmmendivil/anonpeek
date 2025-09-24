INSTAGRAM_ALT = 'imginn.com'
TWITTER_ALT = 'xcancel.com'

// HOST
const parsedUrl = new URL(document.location)
let redirectTo

if (parsedUrl.host.includes('instagram.com')) {
  let altURL

  // login flow screen
  if (parsedUrl.search.includes('?next')) {
    const params = new URLSearchParams(parsedUrl.search)
    const username = params.get('next')
    altURL = new URL(`https://${INSTAGRAM_ALT}${username}`)

  // public profile page
  } else {
    altURL = new URL(parsedUrl.pathname, `https://${INSTAGRAM_ALT}`)
  }

  redirectTo = altURL
}
if (parsedUrl.host.includes('x.com') || parsedUrl.host.includes('twitter.com')) {
  let xcancelURL

  // login flow screen
  if (parsedUrl.search.includes('?redirect_after_login')) {
    const params = new URLSearchParams(parsedUrl.search)
    const username = params.get('redirect_after_login')
    xcancelURL = new URL(`https://${TWITTER_ALT}${username}`)

  // public profile page
  } else {
    xcancelURL = new URL(parsedUrl.pathname, `https://${TWITTER_ALT}`)
  }

  redirectTo = xcancelURL
}

if (redirectTo) {
  window.location = redirectTo.toString()
}

// LINKS
const links = document.querySelectorAll('a[href*="instagram.com"], a[href*="x.com"], a[href*="twitter.com"]')
if (links.length) {
  links.forEach(l => {
    const url = new URL(l.href)
    l.href = (url.host.includes('instagram.com'))
      ? `https://${INSTAGRAM_ALT}${url.pathname}`
      : `https://${TWITTER_ALT}${url.pathname}`
  })
}

