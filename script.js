// Video data
const videos = [
  {
    title: "Building a Modern Web Application with JavaScript",
    channel: "Code Masters",
    views: "1.2M views",
    time: "3 days ago",
    duration: "15:32"
  },
  {
    title: "10 Advanced CSS Techniques You Should Know",
    channel: "Design Academy",
    views: "856K views",
    time: "1 week ago",
    duration: "12:45"
  },
  {
    title: "The Complete Guide to React Hooks in 2024",
    channel: "Dev Education",
    views: "2.1M views",
    time: "2 weeks ago",
    duration: "22:18"
  },
  {
    title: "Mastering TypeScript: From Beginner to Pro",
    channel: "Code Masters",
    views: "945K views",
    time: "1 month ago",
    duration: "18:29"
  },
  {
    title: "UI/UX Design Principles for Developers",
    channel: "Design Academy",
    views: "673K views",
    time: "3 weeks ago",
    duration: "14:56"
  },
  {
    title: "Node.js Best Practices and Performance Tips",
    channel: "Backend Bytes",
    views: "1.5M views",
    time: "5 days ago",
    duration: "20:12"
  }
];

const shorts = [
  {
    title: "Quick CSS Flex Trick",
    views: "2.3M views"
  },
  {
    title: "JavaScript One-Liner Magic",
    views: "1.8M views"
  },
  {
    title: "Design System Setup in 60s",
    views: "987K views"
  },
  {
    title: "Git Commands You Need",
    views: "1.2M views"
  },
  {
    title: "API Error Handling Tip",
    views: "756K views"
  },
  {
    title: "React Performance Hack",
    views: "1.9M views"
  }
];

const moreVideos = [
  {
    title: "Full Stack Development Roadmap 2024",
    channel: "Career Coder",
    views: "3.2M views",
    time: "1 day ago",
    duration: "25:43"
  },
  {
    title: "Database Design Patterns Explained",
    channel: "Backend Bytes",
    views: "1.1M views",
    time: "4 days ago",
    duration: "17:38"
  },
  {
    title: "Modern JavaScript Features You Must Learn",
    channel: "Dev Education",
    views: "2.8M views",
    time: "6 days ago",
    duration: "19:22"
  },
  {
    title: "CSS Grid vs Flexbox: When to Use Each",
    channel: "Design Academy",
    views: "1.6M views",
    time: "2 weeks ago",
    duration: "13:54"
  },
  {
    title: "Building RESTful APIs with Express",
    channel: "Backend Bytes",
    views: "892K views",
    time: "1 week ago",
    duration: "21:07"
  },
  {
    title: "Web Security Fundamentals Every Dev Should Know",
    channel: "Security First",
    views: "1.4M views",
    time: "3 days ago",
    duration: "16:31"
  }
];

// Render video card
function createVideoCard(video) {
  return `
    <div class="video-card">
      <div class="video-thumbnail">
        <div class="thumbnail-image">▶</div>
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
      <div class="short-thumbnail">▶️</div>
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