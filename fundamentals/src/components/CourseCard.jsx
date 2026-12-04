import './course-card.css';

export default function CourseCard({ id, title = "Unbekannt", lessons, price = 0, challenges = false, isSpecial = false, children }) {

    return (
    <div className="course-card" id={`card-${id}`}>
      <h3>{title}</h3>
      <p className="lessons-count">
        {lessons === undefined ? "keine Lektionen" : `Lektionenanzahl: ${lessons}`}
      </p>
      
      <div className="info">
        {price === 0 ? <span className="free">kostenlos</span> : <span className="price">{price} Euro€</span>}
        <span>{challenges ? "Enthält Herausforderungen" : "Enthält keine Herausforderungen"}</span>
      </div>
      {isSpecial && <span className="special">Special</span>}
      {/* {children} */}
    </div>
  );

}