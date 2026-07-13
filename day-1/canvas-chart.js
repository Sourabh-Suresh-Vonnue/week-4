const canvasBarChart = document.querySelector(".canvas-bar-chart");

const ctx = canvasBarChart.getContext("2d");

let salesData = [
  { month: "Jan", sales: 150 },
  { month: "Feb", sales: 100 },
  { month: "Mar", sales: 70 },
  { month: "Apr", sales: 50 },
  { month: "May", sales: 70 },
  { month: "Jun", sales: 90 },
  { month: "Jul", sales: 100 },
  { month: "Aug", sales: 150 },
  { month: "Sep", sales: 140 },
  { month: "Oct", sales: 140 },
  { month: "Nov", sales: 150 },
  { month: "Dec", sales: 160 },
];

const padding = 20;
const chartWidth = canvasBarChart.width - padding * 2;
const chartHeight = canvasBarChart.height - padding * 2;

const maxValue = Math.max(...salesData.map((data) => data.sales));
const yAxisMaxValue = Math.ceil(maxValue / 100) * 100;
const gridLineCount = 10;

const barWidth = (chartWidth / salesData.length) * 0.7;
const barSpacing = (chartWidth / salesData.length) * 0.3;

function drawGridandAxis() {
  ctx.strokeStyle = "black";
  ctx.fillStyle = "black";
  ctx.textAlign = "left";
  ctx.textBasline = "middle";

  for (i = 0; i < gridLineCount; i++) {
    const yValue = (yAxisMaxValue / gridLineCount) * i;
    const y = padding + chartHeight - (yValue / yAxisMaxValue) * chartHeight;

    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(padding + chartWidth, y);
    ctx.stroke();

    ctx.fillText(yValue, 0, y);
  }

  ctx.beginPath();
  ctx.moveTo(padding, padding);
  ctx.lineTo(padding, canvasBarChart.height - padding);
  ctx.lineTo(canvasBarChart.width - padding, canvasBarChart.height - padding);
  ctx.stroke();
}

let bars = Array.from(salesData, (data, index) => {
  return { value: data.sales };
});

function drawBars(progess) {
  salesData.forEach((data, index) => {
    const barHeight = (data.sales / yAxisMaxValue) * chartHeight * progess;
    const x = padding + index * (barWidth + barSpacing) + barSpacing / 2;
    const y = canvasBarChart.height - padding - barHeight;
    //   const y = padding + chartHeight - barHeight;

    const linearGrad = ctx.createLinearGradient(x, y + barHeight, x, y);
    linearGrad.addColorStop(0, "lightblue");
    linearGrad.addColorStop(1, "darkblue");
    ctx.fillStyle = linearGrad;
    ctx.fillRect(x, y, barWidth, barHeight);
    if (progess >= 1) {
      Object.assign(bars[index], {
        x0: x + padding,
        y0: y + padding,
        x1: x + barWidth + padding,
        y1: y + barHeight + padding,
      });
    }
    ctx.fillStyle = "black";
    ctx.textAlign = "center";
    ctx.fillText(
      data.month,
      x + barWidth / 2,
      canvasBarChart.height - padding + 10,
    );
  });
}

let animationProgress = 0;
const animationDuration = 1000;
let startTime = null;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function animateBars(timestamp) {
  if (!startTime) startTime = timestamp;
  const elapsed = timestamp - startTime;

  const timeProgress = Math.min(elapsed / animationDuration, 1);

  animationProgress = easeOutCubic(timeProgress);

  ctx.clearRect(0, 0, canvasBarChart.width, canvasBarChart.height);
  drawGridandAxis();
  drawBars(animationProgress);

  if (timeProgress < 1) {
    requestAnimationFrame(animateBars);
  }
}
requestAnimationFrame(animateBars);

const tooltip = document.querySelector(".tooltip");

/**
 *
 * @param {Event} event
 */
function mouseHover(event) {
  const canvasBarChartRect = canvasBarChart.getBoundingClientRect();

  const mouseX = event.clientX - canvasBarChartRect.left;
  const mouseY = event.clientY - canvasBarChartRect.top;

  const barValue = getBarValue(mouseX, mouseY);
  if (barValue) {
    tooltip.textContent = barValue.value;
    tooltip.style.top = mouseY + 10 + "px";
    tooltip.style.left = mouseX + 10 + "px";
    tooltip.style.display = "block";
  } else {
    tooltip.textContent = "";
    tooltip.style.display = "none";
  }
}

function getBarValue(mouseX, mouseY) {
  return bars.find(
    (bar, index) =>
      bar.x0 <= mouseX &&
      mouseX <= bar.x1 &&
      bar.y0 <= mouseY &&
      mouseY <= bar.y1,
  );
}

canvasBarChart.addEventListener("mousemove", mouseHover);

const downloadBtn = document.querySelector(".download-btn");
downloadBtn.addEventListener("click", () => {
  const downloadURL = canvasBarChart.toDataURL("image/png");
  const downloadLink = document.createElement("a");
  downloadLink.href = downloadURL;
  downloadLink.download = "sales-chart.png";
  downloadLink.click();
});
