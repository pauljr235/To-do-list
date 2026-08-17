import SideBar from "./containers/SideBar";
import TaskList from "./containers/TaskList";
import { Container, GlobalCss } from "./styles";

function App() {
  return (
    <>
      <GlobalCss />
      <Container>
        <SideBar />
        <TaskList />
      </Container>
    </>
  );
}

export default App;
