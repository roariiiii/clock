function updateClock() {
  const now = new Date();

  // 時刻
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('time').textContent = `${hours}:${minutes}:${seconds}`;

  // 日付
  const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' };
  const dateStr = now.toLocaleDateString('ja-JP', options);
  document.getElementById('date').textContent = dateStr;
}

// 1秒ごとに更新
setInterval(updateClock, 1000);
updateClock();
