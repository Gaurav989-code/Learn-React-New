import ApiCalling from "./components/ApiCalling";
import GalleryProject from "./components/galleryProject";
import LocalStorage from "./components/LocalStorage";
import Notes from "./components/Notes";
import State from "./components/State";

function App() {
  return (
    <div className="w-full h-[100vh] bg-black text-white">
      {/* <State /> */}
      {/* <Notes /> */}
      {/* <LocalStorage /> */}
      {/* <ApiCalling /> */}
      <GalleryProject />

    </div>
  );
}

export default App;
