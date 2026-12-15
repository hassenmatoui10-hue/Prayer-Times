
import './App.css'
import BasicButtons from  './coment/maincotext.jsx'
import makh from "./images/makh.jpg";
function App() {
 

  return (
<>
<div
  className="App"
  style={{
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.33), rgba(0, 0, 0, 0.39)), url(${makh})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    height: "105vh",
    width: "100%"
  }}
>
<BasicButtons/>
</div>

</>
  )
}

export default App
