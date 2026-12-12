import { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, ChevronDown, Circle, Search, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import type { WebDemoKind } from '@/data/webProjectTypes';

const storeProducts = [
  { name: 'Motion Runner', kind: 'Footwear', price: 128, image: '/world-web/runner.png', tone: 'chalk' },
  { name: 'Field Sling', kind: 'Carry', price: 86, image: '/world-web/carry.png', tone: 'moss' },
  { name: 'Still Bottle', kind: 'Hydration', price: 34, image: '/world-web/bottle.png', tone: 'stone' },
];

const shipments = [
  { id: 'RW-48219', destination: 'Rotterdam, NL', cargo: 'Textile rolls', mode: 'Ocean · Container', status: 'In transit', eta: 'Today, 16:40', progress: 72 },
  { id: 'RW-48206', destination: 'Hamburg, DE', cargo: 'Machine parts', mode: 'Road · Freight', status: 'At hub', eta: 'Tomorrow, 09:15', progress: 46 },
  { id: 'RW-48188', destination: 'Antwerp, BE', cargo: 'Retail fixtures', mode: 'Rail · Intermodal', status: 'Exception', eta: 'Review needed', progress: 58 },
  { id: 'RW-48173', destination: 'Lyon, FR', cargo: 'Packaging stock', mode: 'Road · Freight', status: 'Delivered', eta: 'Completed', progress: 100 },
];

function InterfaceFragments({ compact }: { compact: boolean }) {
  const [arrangement, setArrangement] = useState<'composed' | 'sequence'>('composed');
  const [activeFilter, setActiveFilter] = useState('All work');
  const [saved, setSaved] = useState(false);
  const fragmentCopy: Record<string, { title: string; note: string }> = {
    'All work': { title: 'Make room for the details.', note: 'Small decisions. Clear direction. Interfaces with a little more intention.' },
    Interface: { title: 'Let the layout breathe.', note: 'A clear hierarchy gives every part of the interface a reason to be there.' },
    Motion: { title: 'Make movement feel earned.', note: 'A measured transition helps the eye follow what changed and why.' },
  };

  return (
    <div className={`web-demo web-fragments ${compact ? 'is-compact' : ''}`}>
      <div className="demo-toolbar">
        <span className="demo-brand"><span className="demo-mark">r.</span> Fieldnotes</span>
        <span className="demo-toolbar-links"><span>Projects</span><span>About</span><Circle size={7} /></span>
      </div>
      <div className={`fragment-layout fragment-layout-${arrangement}`}>
        <div className="fragment-rail"><span className="fragment-rail-dot" /><span /><span /><span /></div>
        <div className="fragment-main">
          <div className="fragment-kicker">Independent practice · 2025</div>
          <div className="fragment-heading">{fragmentCopy[activeFilter].title}</div>
          <div className="fragment-copy">{fragmentCopy[activeFilter].note}</div>
          <div className="fragment-actions"><button type="button" onClick={() => setSaved((value) => !value)} aria-pressed={saved}>{saved ? 'Saved to notes' : 'Save this study'}</button><ArrowUpRight size={14} /></div>
        </div>
        <div className="fragment-side">
          <div className="fragment-note"><span className="fragment-note-index">01 / 04</span><strong>Set the rhythm</strong><span>Spacing is part of the voice.</span><div className="fragment-note-line" /></div>
          <div className="fragment-mini-card"><span>ACTIVE STUDY</span><strong>Quiet systems</strong><span>Interface fragments · 4 min read</span><ArrowDownRight size={14} /></div>
        </div>
      </div>
      {!compact && <div className="fragment-controls"><div className="demo-segment" role="group" aria-label="Interface composition"><button type="button" aria-pressed={arrangement === 'composed'} onClick={() => setArrangement('composed')}>Composed</button><button type="button" aria-pressed={arrangement === 'sequence'} onClick={() => setArrangement('sequence')}>Motion sequence</button></div><div className="demo-segment" role="group" aria-label="Project filter">{['All work', 'Interface', 'Motion'].map((filter) => <button key={filter} type="button" aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div></div>}
      <div className="fragment-footer"><span>INTERFACE STUDY</span><span>01 — 04</span><span className="fragment-footer-meter"><i /></span></div>
    </div>
  );
}

const codeLines = [
  [<><span className="code-purple">const</span> <span className="code-cyan">interface</span> = {'{'}</>],
  [<>  <span className="code-blue">intent</span>: <span className="code-green">"make space for the work"</span>,</>],
  [<>  <span className="code-blue">motion</span>: <span className="code-green">"soft, never hurried"</span>,</>],
  [<>  <span className="code-blue">surface</span>: <span className="code-green">"quiet / tactile / precise"</span>,</>],
  [<>  <span className="code-blue">focus</span>: <span className="code-green">"one clear next step"</span></>],
  [<> {'}'}</>],
  [<><span className="code-purple">function</span> <span className="code-cyan">compose</span>(fragments) {'{'}</>],
  [<>  <span className="code-purple">return</span> fragments.<span className="code-yellow">map</span>((piece) =&gt; {'{'}</>],
  [<>    ...piece, <span className="code-blue">visible</span>: <span className="code-purple">true</span>,</>],
  [<>    <span className="code-blue">transition</span>: <span className="code-green">"cubic-bezier(.2,.8,.2,1)"</span></>],
  [<>  {'}'});</>],
  [<> {'}'}</>],
  [<><span className="code-comment">// hierarchy is a kind of hospitality</span></>],
  [<>export <span className="code-purple">default</span> compose;</>],
];

function CodeTexture({ compact }: { compact: boolean }) {
  const [density, setDensity] = useState(8);
  const [legible, setLegible] = useState(true);
  const visibleLines = useMemo(() => codeLines.slice(0, density), [density]);

  return (
    <div className={`web-demo web-code ${compact ? 'is-compact' : ''} ${legible ? 'is-legible' : 'is-atmospheric'}`}>
      <div className="code-topline"><span className="code-file"><i /> layout.tsx <span>—</span> motion study</span><span className="code-live"><i /> LIVE PREVIEW</span></div>
      <div className="code-stage">
        <div className="code-texture" aria-hidden="true">{visibleLines.map((line, index) => <div className="code-line" key={index}><span className="code-number">{String(index + 1).padStart(2, '0')}</span><code>{line}</code></div>)}</div>
        <div className="code-glass-card"><span className="code-card-kicker">A NOTE ON INTERACTION</span><strong>Good motion<br />has a reason.</strong><span>It gives the eye a path, and the hand a response.</span><div className="code-card-rule"><i /></div><span className="code-card-index">FIELD NOTE / 07</span></div>
      </div>
      {!compact && <div className="code-controls"><label className="code-density">Code density <input aria-label="Code density" type="range" min="5" max={codeLines.length} value={density} onChange={(event) => setDensity(Number(event.target.value))} /><span>{String(density).padStart(2, '0')}</span></label><button className="code-contrast" type="button" onClick={() => setLegible((value) => !value)} aria-pressed={legible}>{legible ? 'Legibility: clear' : 'Legibility: atmospheric'}</button></div>}
      <div className="code-caption"><span>REAL CODE · VISUAL MATERIAL</span><span>TSX / 001</span></div>
    </div>
  );
}

function Storefront({ compact }: { compact: boolean }) {
  const [category, setCategory] = useState('All');
  const [bag, setBag] = useState(0);
  const [bagOpen, setBagOpen] = useState(false);
  const [added, setAdded] = useState('');
  const visibleProducts = category === 'All' ? storeProducts : storeProducts.filter((product) => product.kind === category);
  const categories = ['All', 'Footwear', 'Carry', 'Hydration'];

  return (
    <div className={`web-demo web-store ${compact ? 'is-compact' : ''}`}>
      <div className="store-nav"><span className="store-wordmark">FIELD<span>/</span>SUPPLY</span><span className="store-nav-links"><span>Objects</span><span>Our approach</span></span><button className="store-bag" type="button" aria-label={`${bag} items in bag`} aria-expanded={bagOpen} onClick={() => setBagOpen((value) => !value)}><ShoppingBag size={13} /><span>Bag</span><b>{String(bag).padStart(2, '0')}</b></button>{bagOpen && <div className="store-bag-popover" role="status">{bag ? `${bag} ${bag === 1 ? 'item' : 'items'} in your sample bag. Checkout is disabled in this prototype.` : 'Your bag is waiting for a first pick.'}</div>}</div>
      <div className="store-hero"><div><span className="store-overline">GOOD GEAR. LONGER OUT THERE.</span><strong>Built for the<br />in-between.</strong><span>Everyday pieces, considered down to the last stitch.</span></div><span className="store-hero-mark">F/S<br /><i>01—04</i></span></div>
      <div className="store-collection-bar"><span>THE FIELD EDIT <small>03 objects</small></span><span className="store-filter-label"><SlidersHorizontal size={12} /> FILTER</span></div>
      <div className="store-categories" role="group" aria-label="Product category">{categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <div className="store-products">{visibleProducts.map((product, index) => <article className="store-product" key={product.name}><div className={`store-product-photo tone-${product.tone}`}><img src={product.image} alt={product.name} loading="lazy"/><span className="store-product-number">0{index + 1}</span><button type="button" className="store-quick-add" aria-label={`Add ${product.name} to bag`} onClick={() => { setBag((value) => value + 1); setAdded(product.name); }}>+</button></div><div className="store-product-meta"><div><span>{product.kind}</span><strong>{product.name}</strong></div><span>${product.price}</span></div></article>)}</div>
      {!compact && <div className="store-demo-footer"><span aria-live="polite">{added ? <><Check size={12} /> {added} added to your sample bag</> : 'A small collection. Made to go further.'}</span><span>DEMO STORE · NO CHECKOUT</span></div>}
      {compact && <span className="sr-only" aria-live="polite">{added ? `${added} added. ${bag} items in bag.` : `${bag} items in bag.`}</span>}
    </div>
  );
}

function CargoDesk({ compact }: { compact: boolean }) {
  const [filter, setFilter] = useState('All loads');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(shipments[0].id);
  const [activeView, setActiveView] = useState('Overview');
  const selectedShipment = shipments.find((shipment) => shipment.id === selected) ?? shipments[0];
  const rows = shipments.filter((shipment) => {
    const matchesFilter = filter === 'All loads' || shipment.status === filter;
    const term = search.trim().toLowerCase();
    const matchesSearch = !term || `${shipment.id} ${shipment.destination} ${shipment.cargo} ${shipment.mode}`.toLowerCase().includes(term);
    return matchesFilter && matchesSearch;
  });

  return (
    <div className={`web-demo web-cargo ${compact ? 'is-compact' : ''}`}>
      <div className="cargo-topbar"><span className="cargo-logo"><span>F</span> FORWARD / OPS</span><span className="cargo-environment">DEMO ENVIRONMENT <i /></span><span className="cargo-user"><span>MC</span> Morgan Chen <ChevronDown size={12} /></span></div>
      <div className="cargo-workspace">
        <aside className="cargo-sidebar"><span className="cargo-workspace-label">WORKSPACE</span>{['Overview', 'Shipments', 'Exceptions', 'Documents'].map((item, index) => <button type="button" key={item} className={activeView === item ? 'is-active' : ''} onClick={() => setActiveView(item)}><span className="cargo-nav-icon">{['◫', '↗', '!', '▤'][index]}</span>{item}{item === 'Exceptions' && <i>1</i>}</button>)}<div className="cargo-sidebar-bottom"><span>REGION</span><strong>Europe · West</strong></div></aside>
        <div className="cargo-main">
          <div className="cargo-heading"><div><span className="cargo-breadcrumb">OPERATIONS / {activeView.toUpperCase()}</span><h3>{activeView === 'Overview' ? 'Good morning, Morgan' : activeView}</h3><p>Here’s what’s moving across your network today.</p></div><button type="button" className="cargo-export">Export manifest <ArrowDownRight size={12} /></button></div>
          <div className="cargo-metrics"><div><span>ACTIVE SHIPMENTS</span><strong>128</strong><small><i /> 12 added this week</small></div><div><span>ON-TIME ARRIVAL</span><strong>96.4<small>%</small></strong><small className="cargo-positive">↑ 2.1% vs last week</small></div><div><span>NEEDS ATTENTION</span><strong className="cargo-attention">04</strong><small>1 requires review</small></div></div>
          <div className="cargo-table-panel"><div className="cargo-table-title"><div><strong>Shipment manifest</strong><span>Sample records · updated just now</span></div><label className="cargo-search"><Search size={12} /><input aria-label="Search shipments" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a shipment" /></label></div><div className="cargo-filters" role="group" aria-label="Filter shipment status">{['All loads', 'In transit', 'At hub', 'Exception'].map((item) => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}{item === 'Exception' && <i />}</button>)}</div>
            <div className="cargo-rows">{rows.map((shipment) => <button type="button" className={`cargo-row ${selected === shipment.id ? 'is-selected' : ''}`} key={shipment.id} onClick={() => setSelected(shipment.id)}><span className="cargo-row-id">{shipment.id}<small>{shipment.mode}</small></span><span className="cargo-row-destination">{shipment.destination}<small>{shipment.cargo}</small></span><span className={`cargo-status status-${shipment.status.toLowerCase().replace(/ /g, '-')}`}><i />{shipment.status}</span><span className="cargo-row-eta">{shipment.eta}<small>ETA</small></span></button>)}{rows.length === 0 && <p className="cargo-empty">No sample shipments match that search.</p>}</div>
          </div>
          {!compact && <div className="cargo-detail"><div className="cargo-detail-head"><span>SELECTED SHIPMENT</span><strong>{selectedShipment.id}</strong><span className={`cargo-status status-${selectedShipment.status.toLowerCase().replace(/ /g, '-')}`}><i />{selectedShipment.status}</span></div><div className="cargo-route"><div><span>ORIGIN</span><strong>Port of Singapore</strong></div><div className="cargo-route-line"><i /><span>{selectedShipment.progress}%</span><i /></div><div><span>DESTINATION</span><strong>{selectedShipment.destination}</strong></div></div><div className="cargo-timeline"><span className="is-complete"><i />Booking confirmed</span><span className="is-complete"><i />Departed Singapore</span><span className={selectedShipment.status === 'Exception' ? 'is-exception' : ''}><i />{selectedShipment.status === 'Exception' ? 'Customs review' : 'Arrival processing'}</span></div></div>}
          <span className="cargo-sample-note">FICTIONAL SAMPLE DATA · FRONT-END PROTOTYPE</span>
        </div>
      </div>
    </div>
  );
}

export default function WebProjectDemos({ demo, compact = false }: { demo: WebDemoKind; compact?: boolean }) {
  switch (demo) {
    case 'fragments': return <InterfaceFragments compact={compact} />;
    case 'code': return <CodeTexture compact={compact} />;
    case 'store': return <Storefront compact={compact} />;
    case 'cargo': return <CargoDesk compact={compact} />;
  }
}
