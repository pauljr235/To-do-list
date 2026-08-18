import TaskCard from "../../components/TaskCard";
import { Container } from "./styles";

const TaskList = () => (
  <Container>
    <p>2 tarefas marcadas como: 'todas' e 'termo'</p>
    <ul>
      <li>
        <TaskCard />
      </li>
      <li>
        <TaskCard />
      </li>
      <li>
        <TaskCard />
      </li>
      <li>
        <TaskCard />
      </li>
    </ul>
  </Container>
);

export default TaskList;
