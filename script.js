const weddingDate = new Date(2026, 4, 19, 1, 18, 13).getTime();

/*
Format:
(2026, 5, 18, 1, 18, 13)

TAHUN
BULAN (0-11)
TANGGAL
JAM
MENIT
DETIK
*/

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {

  const now = new Date().getTime();

  const distance = weddingDate - now;

  if (distance <= 0) {

    document.querySelector(".countdown").innerHTML =
      "<h2>Acara Sedang Berlangsung 💙</h2>";

    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) /
    (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60)) / 1000
  );

  daysEl.innerHTML = days;
  hoursEl.innerHTML = hours;
  minutesEl.innerHTML = minutes;
  secondsEl.innerHTML = seconds;
}

updateCountdown();

setInterval(updateCountdown, 1000);