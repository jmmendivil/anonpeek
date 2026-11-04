// block scope: a top-level const breaks the script on the second click
{
  const portal = document.body.querySelector('div[data-type="portal"]')
  const input = document.body.querySelector('.bottom-safeAreaInsetBottom')

  portal?.remove()
  input?.remove()
}
