const params = new URLSearchParams(window.location.search);

function coordinate(key, limit) {
  const value = params.get(key)?.trim();
  if (!value || !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(value)) {
    return null;
  }
  const number = Number(value);
  return Number.isFinite(number) && Math.abs(number) <= limit ? number : null;
}

const lat = coordinate('lat', 90);
const lon = coordinate('lon', 180);
if (lat === null || lon === null) {
  document.getElementById('error').textContent =
    'This marker link has missing or invalid coordinates. Ask the sender to share the marker again.';
} else {
  const name = params.get('name')?.trim() || params.get('nickname')?.trim();
  if (name) {
    const heading = document.getElementById('name');
    heading.textContent = name;
    heading.hidden = false;
  }
  document.getElementById('lat').textContent = lat.toFixed(6);
  document.getElementById('lon').textContent = lon.toFixed(6);
  document.getElementById('coordinates').hidden = false;

  const map = document.getElementById('map_iframe');
  map.src = `https://www.google.com/maps?z=15&output=embed&q=${lat},${lon}`;
  map.hidden = false;
}
