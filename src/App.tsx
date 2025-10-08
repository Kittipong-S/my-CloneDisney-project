// import TodoItem from "./component/todoitem"
// import { dummyData } from "./data/todo"
// import Navbar from "./component/navbar"
import Footer from "./component/footer"
import Login from "./component/login/login"
import NavbarV2 from "./component/navbar/navbarV2"
import Slider from "./component/Slider/Slider"
import ProductionHouse from "./component/productionHouse"
import GenreMovieList from "./component/GenreMovieList"

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      {/* <Navbar /> */}
      <NavbarV2/>
        <Slider/>
        <ProductionHouse/>
        <GenreMovieList/>
      
      {/* <Footer /> */}
    </>
  )
}

export default App
