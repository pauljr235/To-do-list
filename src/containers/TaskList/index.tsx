import TaskCard from "../../components/TaskCard";
import { Container } from "./styles";

import { useSelector } from "react-redux";
import { RootReducer } from "../../store";

const TaskList = () => {

  const { items } = useSelector((state: RootReducer) => state.tasks)

  return (
    <Container>
      <p>2 tarefas marcadas como: 'todas' e 'termo'</p>
      <ul>
        {items.map((t) => (
          <li key={t.title}>
            <TaskCard
              id={t.id}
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
