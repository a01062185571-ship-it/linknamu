const profileLinks = [
  { title: "세운모임", href: "https://www.세운모임.kr" },
  { title: "나의 홈", href: "https://miracle-317.netlify.app/" },
  { title: "남양주글로벌센터", href: "https://jolly-taffy-60541e.netlify.app/" },
  { title: "크메르 탐험단", href: "https://poetic-profiterole-4aad0b.netlify.app/" },
];

function DummyProfilePhoto() {
  return (
    <svg
      className="profile-photo"
      role="img"
      aria-label="더미 프로필 사진"
      viewBox="0 0 120 120"
    >
      <circle cx="60" cy="60" r="59" fill="#e1eddc" />
      <circle cx="20" cy="34" r="12" fill="#f3f5e8" />
      <path d="M17 111c5-22 20-34 43-34s38 12 43 34" fill="#63866a" />
      <path
        d="M38 52c0-20 9-31 23-31s23 11 23 31v8c0 16-10 27-23 27S38 76 38 60v-8Z"
        fill="#efc1a0"
      />
      <path
        d="M34 52c-2-22 9-36 28-36 17 0 27 13 24 33-5-4-8-10-9-17-10 10-23 14-41 13l-2 7Z"
        fill="#493b33"
      />
      <path
        d="M49 57h.1m23 0h.1"
        stroke="#493b33"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M53 69c4 3 9 3 13 0"
        stroke="#b66f61"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="bio-page">
      <section className="profile-card" aria-labelledby="profile-name">
        <DummyProfilePhoto />
        <h1 className="profile-name" id="profile-name">
          미라클
        </h1>
        <p className="profile-bio">세계 최강 바이브코더</p>

        <nav className="profile-links" aria-label="프로필 링크">
          {profileLinks.map((link) => (
            <a
              className="profile-link"
              href={link.href}
              key={link.title}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.title}
            </a>
          ))}
        </nav>
      </section>
    </main>
  );
}
