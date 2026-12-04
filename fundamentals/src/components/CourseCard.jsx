import './course-card.css';

export default function CourseCard(courseDetails) {

    return (
    <div className="course-card">
      <p>Kursname ist: {courseDetails.title}</p>
      <p>Anzahl der Kurse ist: {courseDetails.lessons}</p>
      <p>Preis ist: {courseDetails.price}€</p>
    </div>
  );

}