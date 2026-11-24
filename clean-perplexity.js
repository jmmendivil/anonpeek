// block scope: a top-level const breaks the script on the second click
{
  const portal = document.body.querySelector('div[data-state="open"]')
  const sibling = portal.nextElementSibling
  const input = document.body.querySelector('.bottom-safeAreaInsetBottom')

  portal?.remove()
  sibling?.remove()
  input?.remove()
}
