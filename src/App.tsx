import NavbarV2 from "./component/navbar/navbarV2"
import Slider from "./component/Slider/Slider"
import ProductionHouse from "./component/productionHouse"
import GenreMovieList from "./component/GenreMovieList"

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
   
      <NavbarV2/>
        <Slider/>
        <ProductionHouse/>
        <GenreMovieList/>
      
      
    </>
  )
}

export default App
