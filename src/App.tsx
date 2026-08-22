import { Provider } from "react-redux";
import SideBar from "./containers/SideBar";
import TaskList from "./containers/TaskList";
import { Container, GlobalCss } from "./styles";

import { store } from "./store";

function App() {
  return (
    <Provider store={store}>
      <GlobalCss />
      <Container>
        <SideBar />
        <TaskList />
      </Container>
    </Provider>
  );
}

export default App;
