const icons = { activity: '◔', 'arrow-up-right': '↗', zap: 'ϟ' };
const $ = (selector) => document.querySelector(selector);

function metricTemplate(metric) {
  return `<article class="metric-card"><div class="metric-top"><span class="metric-icon ${metric.icon}">${icons[metric.icon]}</span><span class="metric-label">${metric.label}</span><span class="metric-menu">•••</span></div><strong class="metric-value">${metric.value}</strong><p class="metric-detail ${metric.trend}"><span>${metric.trend === 'down' ? '↓' : '↑'}</span>${metric.detail}</p></article>`;
}

function serviceTemplate(service) {
  return `<article class="service-card"><div class="service-title"><span class="service-dot ${service.color}"></span><div><h3>${service.name}</h3><span class="environment">${service.environment}</span></div><span class="service-menu">•••</span></div><div class="service-status"><span class="status-pill"><i></i>${service.status}</span><span class="status-time">2m ago</span></div><div class="service-stats"><div><span>Latency</span><strong>${service.latency}</strong></div><div><span>Uptime</span><strong>${service.uptime}</strong></div><div class="sparkline ${service.color}"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div></div></article>`;
}

function activityTemplate(item) {
  const symbol = item.type === 'deploy' ? '↑' : item.type === 'team' ? '+' : '✓';
  return `<div class="activity-item"><span class="activity-icon ${item.type}">${symbol}</span><div class="activity-copy"><strong>${item.title}</strong><span>${item.description}</span></div><time>${item.time}</time></div>`;
}

function render(data) {
  $('#greeting').innerHTML = `${data.greeting} <span>✦</span>`;
  $('#summary').textContent = data.summary;
  $('#metrics').innerHTML = data.metrics.map(metricTemplate).join('');
  $('#services').innerHTML = data.services.map(serviceTemplate).join('');
  $('#activity-list').innerHTML = data.activity.map(activityTemplate).join('');
  $('#usage-value').textContent = `${data.usage.used}%`;
  $('#usage-label').textContent = data.usage.label;
  $('#usage-bar').style.width = `${data.usage.used}%`;
  $('#updated').textContent = `Last updated just now · Data refreshes automatically every 5 minutes`;
}

async function loadDashboard() {
  $('#loading').hidden = false;
  $('#error').hidden = true;
  $('#dashboard').hidden = true;
  try {
    const response = await fetch('/api/overview');
    if (!response.ok) throw new Error('Request failed');
    render(await response.json());
    $('#dashboard').hidden = false;
  } catch {
    $('#error').hidden = false;
  } finally {
    $('#loading').hidden = true;
  }
}

$('#refresh').addEventListener('click', async () => {
  const button = $('#refresh');
  button.disabled = true;
  button.innerHTML = '<span class="spin">↻</span> Refreshing…';
  await loadDashboard();
  button.disabled = false;
  button.innerHTML = '<span>↻</span> Refresh data';
  $('#toast').classList.add('show');
  setTimeout(() => $('#toast').classList.remove('show'), 2400);
});
$('#retry').addEventListener('click', loadDashboard);
loadDashboard();
