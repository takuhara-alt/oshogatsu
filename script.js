(function () {
  const NEW_YEAR = new Date("2027-01-01T00:00:00+09:00");
  const STORAGE_KEY =
    "oshogatsu-omikuji-" +
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Tokyo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

  const fortunes = [
    {
      rank: "大吉",
      theme: "新しい年の追い風",
      advice: "迷っていた一歩を、今年は踏み出してよい日です。朝の空気を深呼吸してから動き出しましょう。",
    },
    {
      rank: "中吉",
      theme: "積み重ねが実る",
      advice: "派手な変化より、毎日の小さな約束を守ると運が育ちます。身近な人へ短い挨拶を。",
    },
    {
      rank: "小吉",
      theme: "焦らず整える",
      advice: "予定を詰めすぎず、部屋と気持ちを少し片づけると流れが良くなります。お茶を一杯、ゆっくりと。",
    },
    {
      rank: "吉",
      theme: "出会いを大切に",
      advice: "久しぶりに連絡する人がいるなら、年賀の一言がご縁を温めます。笑顔の返事を待ちましょう。",
    },
    {
      rank: "末吉",
      theme: "後半に光が差す",
      advice: "最初は静かでも、続けるほど運が開けます。今日の小さな準備が、あとで助けになります。",
    },
    {
      rank: "凶",
      theme: "立ち止まる勇気",
      advice: "急がなくて大丈夫です。無理な約束はせず、睡眠と食事を先に整えましょう。整えれば流れは戻ります。",
    },
  ];

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const yearMessage = document.getElementById("year-message");
  const countdownLive = document.getElementById("countdown-live");
  const drawBtn = document.getElementById("draw-btn");
  const cylinder = document.getElementById("cylinder");
  const fortuneEl = document.getElementById("fortune");
  const rankEl = document.getElementById("fortune-rank");
  const themeEl = document.getElementById("fortune-theme");
  const adviceEl = document.getElementById("fortune-advice");
  const sky = document.getElementById("sky");

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function updateCountdown() {
    const now = new Date();
    const diff = NEW_YEAR.getTime() - now.getTime();

    if (diff <= 0) {
      daysEl.textContent = "0";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      yearMessage.hidden = false;
      countdownLive.textContent = "あけましておめでとうございます。2027年が始まりました。";
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = String(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
    yearMessage.hidden = true;

    if (seconds === 0) {
      countdownLive.textContent =
        "新年まで、あと" + days + "日" + hours + "時間" + minutes + "分です。";
    }
  }

  function renderFortune(fortune) {
    rankEl.textContent = fortune.rank;
    themeEl.textContent = fortune.theme;
    adviceEl.textContent = fortune.advice;
    fortuneEl.hidden = false;
    drawBtn.textContent = "今日のおみくじは引き済みです";
    drawBtn.disabled = true;
    cylinder.disabled = true;
  }

  function loadSavedFortune() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return;
      }
      const saved = JSON.parse(raw);
      const match = fortunes.find(function (item) {
        return item.rank === saved.rank && item.theme === saved.theme;
      });
      if (match) {
        renderFortune(match);
      }
    } catch (error) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }

  function drawFortune() {
    if (drawBtn.disabled) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    drawBtn.disabled = true;
    cylinder.disabled = true;
    drawBtn.textContent = "筒を振っています…";

    const reveal = function () {
      const fortune = fortunes[Math.floor(Math.random() * fortunes.length)];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fortune));
      renderFortune(fortune);
    };

    if (reduceMotion) {
      reveal();
      return;
    }

    cylinder.classList.add("shaking");
    window.setTimeout(function () {
      cylinder.classList.remove("shaking");
      reveal();
    }, 1400);
  }

  function addSkyBits() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      return;
    }

    for (let i = 0; i < 18; i += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = Math.random() * 100 + "%";
      petal.style.animationDuration = 8 + Math.random() * 8 + "s";
      petal.style.animationDelay = Math.random() * 8 + "s";
      sky.appendChild(petal);
    }

    for (let i = 0; i < 14; i += 1) {
      const spark = document.createElement("span");
      spark.className = "spark";
      spark.style.left = Math.random() * 100 + "%";
      spark.style.animationDuration = 7 + Math.random() * 7 + "s";
      spark.style.animationDelay = Math.random() * 7 + "s";
      sky.appendChild(spark);
    }
  }

  drawBtn.addEventListener("click", drawFortune);
  cylinder.addEventListener("click", drawFortune);

  addSkyBits();
  updateCountdown();
  loadSavedFortune();
  window.setInterval(updateCountdown, 1000);
})();
