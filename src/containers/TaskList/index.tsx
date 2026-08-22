import TaskCard from "../../components/TaskCard";
import { Container } from "./styles";

import * as enums from "../../utils/enums/TaskCard";
import { useSelector } from "react-redux";
import { RootReducer } from "../../store";

const TaskList = () => {

  const { tasks } = useSelector((state: RootReducer) => state)

  return (
    <Container>
      <p>2 tarefas marcadas como: 'todas' e 'termo'</p>
      <ul>
        {tasks.map((t) => (
          <li key={t.title}>
            <TaskCard
              title={t.title}
              priority={t.priority}
              status={t.status}
              description={t.description}
            />
          </li>
        ))}
      </ul>
    </Container>
  );
};

export default TaskList;
