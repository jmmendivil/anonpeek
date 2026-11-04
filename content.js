// block scope: a top-level const breaks the script on the second click
{
  // remove big button
  const pseudoPlayIG = document.querySelectorAll('[data-instancekey]');
  if (pseudoPlayIG.length > 0) pseudoPlayIG.forEach(p => p.remove())

  const pseudoPlayFB = document.querySelectorAll('.__fb-dark-mode.x1afcbsf.x1uhb9sk.x1swf91x');
  if (pseudoPlayFB.length > 0) pseudoPlayFB.forEach(p => p.remove())

  const videos = document.querySelectorAll('video');
  videos.forEach(video => {
    video.setAttribute('controls', 'controls');
  });
}
