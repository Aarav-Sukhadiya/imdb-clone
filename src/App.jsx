import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WatchListProvider } from "./context/WatchListContext";
import NavBar from "./Components/navBar";
import Movies from "./Components/movies";
import WatchList from "./Components/watchList";
import MoodSelector from "./Components/moodSelector";
import SearchResults from "./Components/SearchResults"; 

function App() {
  return (
    <WatchListProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Movies />} />
          <Route path="/watchlist" element={<WatchList />} />
          <Route path="/moodSelector" element={<MoodSelector />} />
          <Route path="/search" element={<SearchResults />} />
        </Routes>
      </BrowserRouter>
    </WatchListProvider>
  );
}

export default App;