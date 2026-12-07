import SectionHeading from './SectionHeading'

export default function Testimonials() {
  return (
    <section className="section alt" id="testimonials">
      <div className="container">
        <SectionHeading title="Testimonials" />
        <article className="testimonial">
          <div className="testimonial-copy">
            <h3>Nemo enim ipsam voluptatem</h3>
            <p>
              Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid cillum eram malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.
            </p>
            <p>
              Dolorem excepturi esse qui amet maxime quibusdam quidem voluptate. Corrupti enim fugiat et repellat cumque est laborum fuga consequuntur. Dolorem nostrum deleniti quam voluptate lorem.
            </p>
            <div className="reviewer">
              <img src="/assets/person-m-3.webp" alt="image" />
              <div>
                <strong>Sara Wilson</strong>
                <span>Designer</span>
              </div>
            </div>
          </div>
          <img className="testimonial-photo" src="/assets/person-f-1.webp" alt="Sara Wilson" />
        </article>
        <div className="slider-controls" aria-label="Testimonial navigation">
          <span>‹</span>
          <span>›</span>
        </div>
      </div>
    </section>
  )
}
