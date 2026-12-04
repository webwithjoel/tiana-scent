export default function Hero({ onFindScent }) {
  return (
    <section id="top" className="hero">
      <div className="hero-content">
        <p className="small-caps">PERFUMES | BODY MISTS | MAKEUP &amp; NAILS</p>
        <h1>Elevate Your Aura</h1>
        <p className="hero-subline">Designer and Arabian perfumes, body mists, combos and glam, delivered nationwide. Retail and wholesale.</p>
        <div className="hero-actions">
          <a className="button button-gold" href="#categories">Shop Perfumes</a>
          <button className="button button-outline" onClick={onFindScent}>Find My Scent</button>
        </div>
      </div>
      <div className="hero-art" aria-label="Club de Nuit Limited Edition and YARA Amazon perfumes">
        <div className="hero-main-image">
          <img src="/images/club-de-nuit-limited.jpg" alt="Club de Nuit Intense Limited Edition" />
        </div>
        <div className="hero-overlap">
          <img src="/images/yara-amazon.jpg" alt="YARA Amazon Eau de Parfum" />
        </div>
      </div>
    </section>
  )
}
