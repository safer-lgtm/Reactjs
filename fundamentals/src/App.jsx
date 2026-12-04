import './App.css'
import CourseCard from './components/CourseCard.jsx'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import courses from './data/courses.js'

export default function App() {

  //const numbers = [1, 2, 3, 4]
  // const results = numbers.map((num) => {
    // return num * 2
  // }) // Map

  //const specialCourses = courses.filter((course) => course.isSpecial === true); // Filter

  const bigCourses = courses.filter((course) => {
    return course.lessons > 50; // Empty List
  });


  return (
    <>
      <Header />

      <main>
           {bigCourses.length > 0 ? (
            
            <div className="courses" id="courses">
              {bigCourses.map((course) => {
                return <CourseCard key={course.id} {...course}/>;
              })}
            </div>

            ) : (
              <div>Keine größere Lektionnen</div>
            )}

      </main>

      <Footer />
    </>
  );
}