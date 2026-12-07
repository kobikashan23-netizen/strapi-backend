export default function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <article className="timeline-item" key={`${item.org}-${item.period}`}>
          <div className="timeline-date">
            <strong>{item.org}</strong>
            <span>{item.period}</span>
          </div>
          <div className="timeline-content">
            <h4>{item.title}</h4>
            <p>{item.text}</p>
            {item.bullets && (
              <ul>
                {item.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}
