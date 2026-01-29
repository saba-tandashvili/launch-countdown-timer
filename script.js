const targetDate = new Date().getTime() + 
((9 * 24 * 60 * 60) + (23 * 60 * 60) + (59 * 60) + 59) * 1000;

function getTimeLeft() {
  const now = new Date().getTime();
  const diff = Math.max(0, targetDate - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    total: diff
  };
}

function updateTime() {
  const { days, hours, minutes, seconds, total } = getTimeLeft();

  document.querySelector('.days .count h1').textContent = days;
  document.querySelector('.hours .count h1').textContent = hours;
  document.querySelector('.minutes .count h1').textContent = minutes;
  document.querySelector('.seconds .count h1').textContent = seconds;

  if (total > 0) {
    setTimeout(updateTime, 1000);
  } else {
    document.querySelector('.seconds .count h1').textContent = "0";
  }
}

updateTime();
