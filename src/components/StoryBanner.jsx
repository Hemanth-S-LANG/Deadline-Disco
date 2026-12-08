import { ArrowUpRight, Sparkles } from "lucide-react";

export default function StoryBanner() {
  return (
    <section className="story-banner" id="about">
      <img
        src="/images/story-banner.jpg"
        alt="Mountain lake at golden hour"
      />
      <div className="story-overlay" />
      <div className="story-content">
        <div className="eyebrow story-eyebrow">
          <Sparkles size={14} /> TRAVEL, WITH A LITTLE MORE SOUL
        </div>
        <h2>
          Go a little further.
          <br />
          <em>Feel a lot more.</em>
        </h2>
        <a href="#experiences" className="story-link">
          The Roamly difference <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="story-caption">
        <span>46°48&apos; N, 9°50&apos; E</span>
        <span>Somewhere in the Swiss Alps</span>
      </div>
    </section>
  );
}
