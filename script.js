// Video data
const videos = [
  {
    title: "Jasper The Dragon Lord",
    channel: "Anime Masters",
    views: "1.2M views",
    time: "3 days ago",
    duration: "15:32",
    thumbnail: "mythical-dragon-beast-anime-style.jpg"
  },
  {
    title: "The all new Lamborghini ventaq",
    channel: "super cars",
    views: "856K views",
    time: "1 week ago",
    duration: "12:45",
    thumbnail: "futuristic-exploration-dubai-s-evolving-cityscape.jpg"
  },
  {
    title: "All Class Awakening God Slayer",
    channel: "HIYTS",
    views: "2.1M views",
    time: "2 weeks ago",
    duration: "22:18",
    thumbnail: "mythical-dragon-beast-anime-style (1).jpg"
  },
  {
    title: "JUJUTSU KAISEN S3",
    channel: "Anime lovers",
    views: "945K views",
    time: "1 month ago",
    duration: "18:29",
    thumbnail: "JUJUTSU KAISEN - Apple TV.jpeg"
  },
  {
    title: "Solo Leveling S3",
    channel: "Jaspers Hub",
    views: "673K views",
    time: "3 weeks ago",
    duration: "14:56",
    thumbnail: "Wallpaper 😄.jpeg"
  },
  {
    title: "Zoro Best Fight Scenes",
    channel: "Backend Bytes",
    views: "1.5M views",
    time: "5 days ago",
    duration: "20:12",
    thumbnail: "download (2).jpeg"
  }
];

const shorts = [
  {
    title: "Tap Tap!!",
    views: "2.3M views",
    thumbnail: "YouTube thumbnail _ Earing _ thumbnail _ Youtube Shorts _ Instagram Reels.jpeg"
  },
  {
    title: "Ordeal",
    views: "1.8M views",
    thumbnail: "photo_2026-01-20_12-03-52.jpg"
  },
  {
    title: "Che Faces His Uncle",
    views: "987K views",
    thumbnail: "photo_2026-01-20_12-05-09.jpg"
  },
  {
    title: "Thanatos Is Back!!",
    views: "1.2M views",
    thumbnail: "photo_2026-01-20_12-06-55.jpg"
  },
  {
    title: "Lord Kofi Akan At His Peak",
    views: "756K views",
    thumbnail: "photo_2026-01-20_12-06-49.jpg"
  },
  {
    title: "4th Lord Abijah",
    views: "1.9M views",
    thumbnail: "photo_2026-01-20_12-06-59.jpg"
  }
];

const moreVideos = [
  {
    title: "GOJO X SUKUNA",
    channel: "Career Coder",
    views: "3.2M views",
    time: "1 day ago",
    duration: "25:43",
    thumbnail: "download (3).jpeg"
  },
  {
    title: "AKAZA !!",
    channel: "Backend Bytes",
    views: "1.1M views",
    time: "4 days ago",
    duration: "17:38",
    thumbnail: "Cosplay Costumes, Cosplay Shoes, Cosplay Wigs Latest & Greatest - CosplayClass_.jpeg"
  },
  {
    title: "Demon Slayer Infinity Castle Part 2",
    channel: "Dev Education",
    views: "2.8M views",
    time: "6 days ago",
    duration: "19:22",
    thumbnail: "download (5).jpeg"
  },
  {
    title: "Why Sukuna is So Strong",
    channel: "Design Academy",
    views: "1.6M views",
    time: "2 weeks ago",
    duration: "13:54",
    thumbnail: "amv thumbnail.jpeg"
  },
  {
    title: "Naruto s5",
    channel: "Backend Bytes",
    views: "892K views",
    time: "1 week ago",
    duration: "21:07",
    thumbnail: "download (7).jpeg"
  },
  {
    title: "AOT IS BACK!!",
    channel: "Security First",
    views: "1.4M views",
    time: "3 days ago",
    duration: "16:31",
    thumbnail: "Attack On Titan Wallpaper 4K Pc Gallery.jpeg"
  }
];

// Render video card
function createVideoCard(video) {
  return `
    <div class="video-card">
      <div class="video-thumbnail">
        <img src="${video.thumbnail}" alt="${video.title}">
        <span class="duration-badge">${video.duration}</span>
      </div>
      <div class="video-info">
        <div class="channel-avatar"></div>
        <div class="video-details">
          <div class="video-title">${video.title}</div>
          <div class="video-metadata">
            <div>${video.channel}</div>
            <div>${video.views} • ${video.time}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}


// Render short card
function createShortCard(short) {
  return `
    <div class="short-card">
      <div class="short-thumbnail">
        <img src="${short.thumbnail}" alt="${short.title}">
      </div>
      <div class="short-title">${short.title}</div>
      <div class="short-views">${short.views}</div>
    </div>
  `;
}

// Populate grids
const videoGrid = document.getElementById('videoGrid');
const shortsContainer = document.getElementById('shortsContainer');
const moreVideosGrid = document.getElementById('moreVideosGrid');

videoGrid.innerHTML = videos.map(createVideoCard).join('');
shortsContainer.innerHTML = shorts.map(createShortCard).join('');
moreVideosGrid.innerHTML = moreVideos.map(createVideoCard).join('');

// Toggle sidebar
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('mainContent');

hamburger.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
  sidebar.classList.toggle('open');
  mainContent.classList.toggle('expanded');
});

// Search functionality
const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('focus', () => {
  searchInput.style.backgroundColor = '#0f0f0f';
});

searchInput.addEventListener('blur', () => {
  if (!searchInput.value) {
    searchInput.style.backgroundColor = '#121212';
  }
});

searchInput.addEventListener('input', (e) => {
  // Search UI behavior (no backend)
  console.log('Search query:', e.target.value);
});