const STEPS = [
  { title: 'Mash', spec: '~60 min · 148–156°F', body: 'Crushed grain soaks in hot water, turning starches into sugars.' },
  { title: 'Boil', spec: '~60 min', body: 'The wort comes to a rolling boil and the hops go in — early for bitterness, late for aroma.' },
  { title: 'Ferment', spec: '~2 weeks · 64–68°F', body: 'Cooled wort goes into the fermenter with yeast and is left alone to do its work.' },
  { title: 'Keg or bottle', spec: '1–3 weeks', body: 'Packaged, carbonated and given time to settle before the first glass.' },
]

const GALLERY = [
  { src: '/photos/mash.webp', caption: 'The mash', alt: 'Crushed grain soaking in a white mash bucket' },
  { src: '/photos/fermenting.webp', caption: 'Fermenting', alt: 'Rows of fermenting buckets on the floor beside shelves of brewing gear' },
  { src: '/photos/grain.webp', caption: 'Grain for the next batches', alt: 'A table piled with bags of malt and grain' },
]

export function BrewDay() {
  return (
    <section id="brewday" className="on-dark">
      <div className="wrap section">
        <div className="eyebrow">03 — How a batch gets made</div>
        <h2 className="display h-section" style={{ marginBottom: 56 }}>Brew Day</h2>
        <div className="split">
          <div className="photo dark has-img">
            <img src="/photos/kettle.webp" alt="Brew kettle steaming on a propane burner in the backyard at dusk" loading="lazy" />
          </div>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="step-no">{String(i + 1).padStart(2, '0')}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="step-head">
                    <h3 className="display">{s.title}</h3>
                    <span className="step-spec">{s.spec}</span>
                  </div>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <ul className="gallery">
          {GALLERY.map(g => (
            <li key={g.src}>
              <div className="photo dark has-img"><img src={g.src} alt={g.alt} loading="lazy" /></div>
              <span className="mono-sm">{g.caption}</span>
            </li>
          ))}
        </ul>
        <p className="fine-print">Times and temperatures are typical for an ale; every recipe is a little different.</p>
      </div>
    </section>
  )
}
