/** location: Fitness Factory address with Google Maps directions link (animation: scene:location) */
export default function Location() {
  const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Moraya+Park+Navale+Heights+4th+floor+60+feet+road+Gangarde+Nagar+Lane+No.+1+Sangvi+Pune';

  return (
    <section id="location" className="l-sec" data-8b-section="location" aria-labelledby="location-title">
      <div className="lo-slide m-slide-3">
        <div className="lo-head">
          <h2 className="m-text-3" id="location-title" data-8b-motion="streak">Visit Us</h2>
          <p className="m-text-5">Fitness Factory is in Sangvi, Pune. Get directions or call ahead.</p>
        </div>
        <div className="lo-body">
          <div className="lo-info">
            <h3 className="m-text-6">Fitness Factory</h3>
            <p className="m-text">Moraya Park, Navale Heights, 4th floor</p>
            <p className="m-text">60 feet road, Gangarde Nagar Lane No. 1</p>
            <p className="m-text">Sangvi, Pune</p>
            <p className="m-text">Phone: <a href="tel:+917385128199" className="m-link">+91 73851 28199</a></p>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="m-btn">
              <span className="m-btn__label">Get Directions</span>
            </a>
          </div>
          <div className="lo-map-placeholder" aria-hidden="true">
            <div className="lo-map-globe" />
          </div>
        </div>
      </div>
    </section>
  );
}
