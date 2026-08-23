const revenueByRegion = { all: '$1.84M', north: '$624k', south: '$408k', west: '$516k', east: '$292k' };
const ordersByRegion = { all: '8,426', north: '2,842', south: '1,956', west: '2,114', east: '1,514' };
const aovByRegion = { all: '$218.40', north: '$219.56', south: '$208.59', west: '$244.09', east: '$192.87' };

const regionFilter = document.querySelector('#regionFilter');
const periodFilter = document.querySelector('#periodFilter');
const toast = document.querySelector('#toast');

function updateDashboard() {
  const region = regionFilter.value;
  const period = periodFilter.value;
  document.querySelector('#revenueValue').textContent = period === 'year' ? '$6.72M' : period === 'q3' ? '$1.55M' : revenueByRegion[region];
  document.querySelector('#ordersValue').textContent = period === 'year' ? '31,804' : period === 'q3' ? '7,806' : ordersByRegion[region];
  document.querySelector('#aovValue').textContent = period === 'year' ? '$211.28' : period === 'q3' ? '$198.56' : aovByRegion[region];
}

regionFilter.addEventListener('change', updateDashboard);
periodFilter.addEventListener('change', updateDashboard);
document.querySelector('#exportBtn').addEventListener('click', () => {
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2400);
});

document.querySelectorAll('.nav-item').forEach((item) => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach((navItem) => navItem.classList.remove('active'));
    item.classList.add('active');
  });
});
