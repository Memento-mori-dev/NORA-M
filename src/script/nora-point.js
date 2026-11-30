for (const point of document.querySelectorAll('.nora-point[aria-pressed]')) {
  point.addEventListener('click', () => {
    const pressed = point.getAttribute('aria-pressed') === 'true';
    point.setAttribute('aria-pressed', String(!pressed));
  });
}
