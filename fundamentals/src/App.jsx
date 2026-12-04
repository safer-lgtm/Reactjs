import './App.css'
import CourseCard from './components/CourseCard.jsx'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'


export default function App() {
  return (
    <>
      <Header />

      <main>
        <div className="courses" id="courses">
        <CourseCard title="HTML" lessons={30} price={15} />
        <CourseCard title="CSS" lessons={20} price={20} />
        <CourseCard title="JS" lessons={80} price={50} />
        <CourseCard title="Reactjs" lessons={70} price={40} />
        <CourseCard title="Git" lessons={20} price={15} />
        <CourseCard title="GitHub" lessons={25} price={20} />
        <CourseCard title="TypeScript" lessons={40} price={30} />
        <CourseCard title="Python" lessons={50} price={35} />
        </div>
      </main>

      <Footer />
    </>
  );
}