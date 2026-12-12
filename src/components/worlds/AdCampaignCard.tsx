import type { VisualAd } from 'virtual:visual-ads';

interface AdCampaignCardProps {
  ad: VisualAd;
}

export default function AdCampaignCard({ ad }: AdCampaignCardProps) {
  const artwork = ad.image || ad.mediaPath;

  return (
    <article className="visual-ad-card">
      <div className="visual-ad-card-art">
        <img
          src={artwork}
          alt={`${ad.brand} ${ad.title} speculative campaign artwork`}
          loading="lazy"
        />
        <div className="visual-ad-art-scrim" aria-hidden="true" />
        <div className="visual-ad-art-topline">
          <span>{ad.brand}</span>
          <span>Spec concept</span>
        </div>
        <div className="visual-ad-art-copy">
          <span>{ad.category}</span>
          <h5>{ad.creativeLine}</h5>
        </div>
      </div>
      <div className="visual-ad-card-caption">
        <div className="visual-ad-card-title-row">
          <h4>{ad.title}</h4>
          <span>{ad.format}</span>
        </div>
        <p>{ad.description}</p>
      </div>
    </article>
  );
}
