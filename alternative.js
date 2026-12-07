// block scope: a top-level const breaks the script on the second click
{
  const INSTAGRAM_ALT = 'imginn.com'
  // more instances: https://status.d420.de/
  const TWITTER_ALT = 'nitter.netbub.com'

  // exact domain or subdomain, so netflix.com does not match x.com
  const isDomain = (host, domain) => host === domain || host.endsWith(`.${domain}`)
  const isInstagram = (host) => isDomain(host, 'instagram.com')
  const isTwitter = (host) => isDomain(host, 'x.com') || isDomain(host, 'twitter.com')

  // keep the redirect on the alt site: //evil.com or @evil.com must not change the host
  const toAlt = (path, alt) => {
    const url = new URL(path.replace(/^[/\\]+/, '/'), `https://${alt}`)
    return url.origin === `https://${alt}` ? url : null
  }

  // HOST
  const parsedUrl = new URL(document.location)
  let redirectTo

  if (isInstagram(parsedUrl.hostname)) {
    let altURL

    // login flow screen
    if (parsedUrl.search.includes('?next')) {
      const params = new URLSearchParams(parsedUrl.search)
      altURL = toAlt(params.get('next') ?? '/', INSTAGRAM_ALT)

      // public profile page
    } else {
      altURL = toAlt(parsedUrl.pathname, INSTAGRAM_ALT)
    }

    redirectTo = altURL
  }
  if (isTwitter(parsedUrl.hostname)) {
    let twitterAltURL

    // login flow screen
    if (parsedUrl.search.includes('?redirect_after_login')) {
      const params = new URLSearchParams(parsedUrl.search)
      twitterAltURL = toAlt(params.get('redirect_after_login') ?? '/', TWITTER_ALT)

      // public profile page
    } else {
      twitterAltURL = toAlt(parsedUrl.pathname, TWITTER_ALT)
    }

    redirectTo = twitterAltURL
  }

  if (redirectTo) {
    window.location = redirectTo.toString()
  }

  // LINKS
  const links = document.querySelectorAll(
    'a[href*="instagram.com"], a[href*="x.com"], a[href*="twitter.com"]'
  )
  if (links.length) {
    links.forEach((l) => {
      const url = new URL(l.href)
      if (isInstagram(url.hostname)) l.href = `https://${INSTAGRAM_ALT}${url.pathname}`
      else if (isTwitter(url.hostname)) l.href = `https://${TWITTER_ALT}${url.pathname}`
    })
  }
}
