import "./App.css";
import logo from "./logo.svg";

import Welcome from "./components/welcome";
import MyProfile from "./components/profile";
import Button from "./components/myBytton";

function App() {
  return (
    <div className="App">
      <Welcome />
      <MyProfile />
      <Button />
    </div>
  );
}

export default App;
