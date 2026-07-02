const videos = [
    { title: "Why are there 60 seconds in a minute? The fascinating history of time", channel: "Veritasium", views: "4.2M views", ago: "2 days ago", dur: "18:42", color: "#e53935", init: "V", seed: "yt1" },
    { title: "The Universe Is Expanding Faster Than We Thought — Here's Why", channel: "Kurzgesagt", views: "6.1M views", ago: "1 week ago", dur: "12:05", color: "#1e88e5", init: "K", seed: "yt2" },
    { title: "Linear Algebra but make it visual — Matrices explained", channel: "3Blue1Brown", views: "8.5M views", ago: "3 days ago", dur: "24:18", color: "#43a047", init: "3", seed: "yt3" },
    { title: "I Asked 100 AI Companies Their Biggest Regret", channel: "Lex Fridman", views: "2.9M views", ago: "5 days ago", dur: "2:47:30", color: "#8e24aa", init: "L", seed: "yt4" },
    { title: "Building a DART-Sized Spacecraft to Deflect an Asteroid", channel: "Mark Rober", views: "12.3M views", ago: "2 weeks ago", dur: "21:55", color: "#f4511e", init: "M", seed: "yt5" },
    { title: "The Most Dangerous Hike in the World — Angel's Landing", channel: "Yes Theory", views: "3.8M views", ago: "4 days ago", dur: "16:20", color: "#00897b", init: "Y", seed: "yt6" },
    { title: "Ranking Every GPU From Best to Worst (2025 edition)", channel: "Linus Tech Tips", views: "1.7M views", ago: "1 day ago", dur: "28:14", color: "#fdd835", init: "L", seed: "yt7" },
    { title: "Making Ramen From Scratch — The Right Way", channel: "Joshua Weissman", views: "5.4M views", ago: "6 days ago", dur: "19:33", color: "#e91e63", init: "J", seed: "yt8" },
    { title: "How Claude Actually Works (It's Not What You Think)", channel: "AI Explained", views: "987K views", ago: "3 days ago", dur: "14:07", color: "#ff6f00", init: "A", seed: "yt9" },
    { title: "Japan's Hidden Villages: A 5-Day Journey Off the Beaten Path", channel: "Lost LeBlanc", views: "2.2M views", ago: "1 week ago", dur: "31:48", color: "#00acc1", init: "L", seed: "yt10" },
    { title: "I Spent 100 Days Playing Only Chess — Here's What Happened", channel: "GothamChess", views: "9.1M views", ago: "2 weeks ago", dur: "22:55", color: "#5e35b1", init: "G", seed: "yt11" },
    { title: "The Economy Is Changing Faster Than Economists Can Track", channel: "Economics Explained", views: "1.5M views", ago: "8 days ago", dur: "17:22", color: "#546e7a", init: "E", seed: "yt12" },
  ];

  function renderGrid() {
    document.getElementById('videoGrid').innerHTML = videos.map(v => `
      <div class="video-card">
        <div class="thumb-wrap">
          <img src="https://picsum.photos/seed/${v.seed}/640/360" alt="${v.title}" loading="lazy" />
          <span class="duration">${v.dur}</span>
          <button class="more-btn" aria-label="More options">⋮</button>
        </div>
        <div class="video-info">
          <div class="ch-avatar" style="background:${v.color}">${v.init}</div>
          <div class="video-meta">
            <p class="video-title">${v.title}</p>
            <p class="video-channel">${v.channel}</p>
            <p class="video-stats">${v.views} • ${v.ago}</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  function setChip(el) {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
  }

  renderGrid();