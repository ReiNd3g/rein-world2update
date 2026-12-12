import { worlds } from '@/data/content';
import WorldSection from '../WorldSection';
import AdCampaignCard from './AdCampaignCard';
import visualAds from 'virtual:visual-ads';

export default function WorldVisuals() {
  const world = worlds[3];
  const reference = visualAds.find((ad) => ad.projectType === 'reference');
  const concepts = visualAds.filter((ad) => ad.projectType === 'concept');

  return (
    <WorldSection world={world} variant="surreal">
      <div className="visual-ads">
        <div className="visual-ads-intro">
          <div className="visual-ads-heading">
            <span className="visual-ads-kicker">Campaign studio / 04</span>
            <h3>
              An image is only the <span className="visual-heading-accent">beginning.</span>
            </h3>
          </div>
          <p className="visual-ads-lede">
            Social-first product campaigns built for the pause, the replay, and the share. Explore a supplied reel reference and original concept work.
          </p>
        </div>

        {reference && (
          <article className="visual-ad-feature">
            <div className="visual-ad-feature-media">
              <video
                controls
                playsInline
                preload="metadata"
                poster={reference.image}
                aria-label={`${reference.brand} supplied short-form advertisement reference`}
              >
                <source src={reference.mediaPath} type="video/mp4" />
                Your browser does not support embedded video.
              </video>
              <span className="visual-ad-playback-label">Owner-supplied reel</span>
            </div>
            <div className="visual-ad-feature-info">
              <span className="visual-ad-feature-eyebrow">Reference reel / creative direction</span>
              <span className="visual-ad-feature-brand">{reference.brand}</span>
              <h4>{reference.title}</h4>
              <p>{reference.description}</p>
              <blockquote>{reference.creativeLine}</blockquote>
              <div className="visual-ad-feature-details">
                <span>{reference.category}</span>
                <span>{reference.format}</span>
              </div>
              <small>The supplied clip is shown as a direction sample, not a commissioned case study.</small>
            </div>
          </article>
        )}

        <div className="visual-ad-projects-heading">
          <div>
            <span>Original spec concepts</span>
            <h4>Built to stop the scroll.</h4>
          </div>
          <p>Three original campaign directions, each labeled as speculative concept work.</p>
        </div>

        <div className="visual-ad-grid">
          {concepts.map((ad) => <AdCampaignCard key={ad.slug} ad={ad} />)}
        </div>
        <p className="visual-ads-footnote">
          Fictional brands and campaign concepts are presented as portfolio explorations, not client commissions.
        </p>
      </div>
    </WorldSection>
  );
}
