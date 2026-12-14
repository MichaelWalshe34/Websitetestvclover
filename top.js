const topLink = document.querySelector('.to-top');
function updateScrollControls() {
  const y = Math.max(0, window.scrollY);
  document.body.classList.toggle('at-top', y <= 8);
  topLink.classList.toggle('visible', y > 350);
}
window.addEventListener('scroll', updateScrollControls, {passive:true});
window.addEventListener('pageshow', updateScrollControls);
updateScrollControls();
