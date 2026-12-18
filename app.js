// Dataset Nyata: World Bank Open Data (2023) & BPS (2015-2024)
const aseanData = [
  { country: "Indonesia", region: "maritim", population: 277.5, gdpPerCapita: 4942, lifeExpectancy: 68.3 },
  { country: "Filipina", region: "maritim", population: 117.3, gdpPerCapita: 3725, lifeExpectancy: 69.8 },
  { country: "Vietnam", region: "daratan", population: 98.9, gdpPerCapita: 4347, lifeExpectancy: 74.6 },
  { country: "Thailand", region: "daratan", population: 71.8, gdpPerCapita: 7172, lifeExpectancy: 76.4 },
  { country: "Myanmar", region: "daratan", population: 54.6, gdpPerCapita: 1187, lifeExpectancy: 65.7 },
  { country: "Malaysia", region: "maritim", population: 34.3, gdpPerCapita: 11649, lifeExpectancy: 75.0 },
  { country: "Kamboja", region: "daratan", population: 16.9, gdpPerCapita: 1759, lifeExpectancy: 70.1 },
  { country: "Laos", region: "daratan", population: 7.6, gdpPerCapita: 2040, lifeExpectancy: 68.9 },
  { country: "Singapura", region: "maritim", population: 5.9, gdpPerCapita: 84734, lifeExpectancy: 83.2 },
  { country: "Brunei Darussalam", region: "maritim", population: 0.45, gdpPerCapita: 33431, lifeExpectancy: 74.9 }
];

// Data Tren Pertumbuhan Ekonomi Indonesia (%) - BPS / World Bank
const indonesiaGrowth = [
  { year: "2015", growth: 4.88 },
  { year: "2016", growth: 5.03 },
  { year: "2017", growth: 5.07 },
  { year: "2018", growth: 5.17 },
  { year: "2019", growth: 5.02 },
  { year: "2020", growth: -2.07 },
  { year: "2021", growth: 3.70 },
  { year: "2022", growth: 5.31 },
  { year: "2023", growth: 5.05 },
  { year: "2024", growth: 5.03 }
];

// Warna Palette
const colors = [
  "#38bdf8", "#818cf8", "#34d399", "#fbbf24", "#f87171",
  "#a78bfa", "#2dd4bf", "#fb923c", "#4ade80", "#e879f9"
];

// 1. Count-Up Animation untuk KPI
function animateCountUp() {
  const elements = document.querySelectorAll(".count-up");
  elements.forEach((el) => {
    const target = parseFloat(el.getAttribute("data-target"));
    const decimals = parseInt(el.getAttribute("data-decimals"));
    let current = 0;
    const steps = 50;
    const increment = target / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current.toLocaleString("id-ID", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });
    }, 20);
  });
}

// 2. Chart.js Default Tooltip & Animation Config
Chart.defaults.color = "#cbd5e1";
Chart.defaults.borderColor = "#334155";
Chart.defaults.animation = { duration: 1000, easing: "easeOutQuart" };

// 3. Bar Chart
let barChart;
function renderBarChart(data, sortKey = "population") {
  const sorted = [...data].sort((a, b) => b[sortKey] - a[sortKey]);
  const ctx = document.getElementById("barChart").getContext("2d");

  if (barChart) barChart.destroy();
  barChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: sorted.map((d) => d.country),
      datasets: [{
        label: "Nilai",
        data: sorted.map((d) => sortKey === "population" ? d.population : sortKey === "gdpPerCapita" ? d.gdpPerCapita : d.lifeExpectancy),
        backgroundColor: colors.slice(0, sorted.length),
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const val = ctx.raw;
              if (sortKey === "population") return `Populasi: ${val} Juta`;
              if (sortKey === "gdpPerCapita") return `PDB/Kapita: $${val.toLocaleString()}`;
              return `Harapan Hidup: ${val} Tahun`;
            }
          }
        }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

// 4. Doughnut Chart
let doughnutChart;
function renderDoughnutChart(data) {
  const ctx = document.getElementById("doughnutChart").getContext("2d");
  if (doughnutChart) doughnutChart.destroy();

  doughnutChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: data.map((d) => d.country),
      datasets: [{
        data: data.map((d) => d.population),
        backgroundColor: colors.slice(0, data.length),
        borderColor: "#1e293b",
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.label}: ${ctx.raw} Juta Jiwa`
          }
        }
      }
    }
  });
}

// 5. Line Chart
const lineCtx = document.getElementById("lineChart").getContext("2d");
new Chart(lineCtx, {
  type: "line",
  data: {
    labels: indonesiaGrowth.map((d) => d.year),
    datasets: [{
      label: "Pertumbuhan Ekonomi (%)",
      data: indonesiaGrowth.map((d) => d.growth),
      borderColor: "#38bdf8",
      backgroundColor: "rgba(56, 189, 248, 0.2)",
      fill: true,
      tension: 0.35,
      pointBackgroundColor: "#f8fafc"
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        callbacks: {
          label: (ctx) => `Pertumbuhan: ${ctx.raw}%`
        }
      }
    },
    scales: {
      y: {
        ticks: { callback: (val) => `${val}%` }
      }
    }
  }
});

// 6. Scatter Chart
const scatterCtx = document.getElementById("scatterChart").getContext("2d");
new Chart(scatterCtx, {
  type: "scatter",
  data: {
    datasets: [{
      label: "Negara ASEAN",
      data: aseanData.map((d) => ({ x: d.gdpPerCapita, y: d.lifeExpectancy, country: d.country })),
      backgroundColor: "#34d399",
      pointRadius: 7,
      pointHoverRadius: 10
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.raw.country}: $${ctx.raw.x.toLocaleString()} | ${ctx.raw.y} Thn`
        }
      }
    },
    scales: {
      x: {
        title: { display: true, text: "PDB per Kapita (US$)" }
      },
      y: {
        title: { display: true, text: "Harapan Hidup (Tahun)" }
      }
    }
  }
});

// 7. Filter & Sort Handler
function updateFilteredCharts() {
  const region = document.getElementById("regionFilter").value;
  const sortKey = document.getElementById("sortSelect").value;
  const filtered = region === "all" ? aseanData : aseanData.filter((d) => d.region === region);
  renderBarChart(filtered, sortKey);
  renderDoughnutChart(filtered);
}

document.getElementById("regionFilter").addEventListener("change", updateFilteredCharts);
document.getElementById("sortSelect").addEventListener("change", updateFilteredCharts);

// Init
animateCountUp();
updateFilteredCharts();