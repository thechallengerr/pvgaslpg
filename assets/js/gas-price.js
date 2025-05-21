// Fetch gas price data
async function fetchGasPrices() {
  try {
    const response = await fetch('/assets/data/gasprice.json');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching gas prices:', error);
    return [];
  }
}

// Create table row
function createTableRow(area, price12, price45) {
  const row = document.createElement('tr');
  row.className = 'even:bg-blue-50';

  row.innerHTML = `
      <td class="px-3 py-2 border border-gray-300 font-semibold">${area}</td>
      <td class="px-3 py-2 border border-gray-300">${price12}</td>
      <td class="px-3 py-2 border border-gray-300">${price45}</td>
  `;

  return row;
}

// Initialize gas price table with continuous scroll
async function initGasPriceTable() {
  const tableBody = document.getElementById('gasPriceTableBody');
  if (!tableBody) return;

  const gasPrices = await fetchGasPrices();
  if (!gasPrices.length) return;

  // Create two copies of the data for seamless scrolling
  const allRows = [...gasPrices, ...gasPrices].map(price =>
    createTableRow(price.area, price.price12, price.price45)
  );

  // Add all rows to the table
  allRows.forEach(row => tableBody.appendChild(row));

  // Calculate total height of all rows
  const rowHeight = allRows[0].offsetHeight;
  const totalHeight = rowHeight * gasPrices.length;

  let position = 0;
  let paused = false;

  // Animation function
  function animate() {
    if (!paused) {
      position -= 0.3; // Slower speed
      if (position <= -totalHeight) {
        position = 0;
      }
      tableBody.style.transform = `translateY(${position}px)`;
    }
    requestAnimationFrame(animate);
  }

  // Pause/resume on hover
  const scrollContainer = tableBody.closest('.overflow-hidden');
  if (scrollContainer) {
    scrollContainer.addEventListener('mouseenter', () => { paused = true; });
    scrollContainer.addEventListener('mouseleave', () => { paused = false; });
  }

  animate();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initGasPriceTable); 