import './App.css'
import CourseCard from './components/CourseCard.jsx'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'


export default function App() {
  
  const htmlCourse = {
    title: "HTML",
    lessons: 30,
    price: 15
  }

  const cssCourse = {
    title: "CSS",
    lessons: 20,
    price: 0
  }

  const jsCourse = {
    title: "JS",
    lessons: 80,
    price: 50
  }

  const reactCourse = {
    title: "Reactjs",
    lessons: 70,
    price: 40
  }

  const gitCourse = {
    title: "Git",
    lessons: 10,
    price: 0
  }

  const tsCourse = {
    title: "TypeScript",
    lessons: 40,
    price: 30
  }

  return (
    <>
      <Header />

      <main>
        <div className="courses" id="courses">

        <CourseCard {...htmlCourse} challenges={true} isSpecial={true}>
          {/* <a href="https://www.w3schools.com/html/" target="_blank" rel="noopener noreferrer">Learn HTML</a> */}
        </CourseCard>
        <CourseCard {...cssCourse} challenges={false} isSpecial={false} />
        <CourseCard {...jsCourse} challenges={true} isSpecial={true}>
          {/* <a href="https://www.w3schools.com/js/" target="_blank" rel="noopener noreferrer">Learn JavaScript</a> */}
        </CourseCard>
        {/* <CourseCard {...reactCourse} /> */}
        <CourseCard {...gitCourse} />
        {/* <CourseCard {...tsCourse} /> */}

        {/* <CourseCard title="Python" /> */}
        </div>
      </main>

      <Footer />
    </>
  );
}