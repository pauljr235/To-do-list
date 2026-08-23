import TaskCard from "../../components/TaskCard";
import { Container } from "./styles";

import { useSelector } from "react-redux";
import { RootReducer } from "../../store";

const TaskList = () => {

  const { items } = useSelector((state: RootReducer) => state.tasks)
  const { term } = useSelector((state: RootReducer) => state.filters)

  const TaskFilter = () => (
    items.filter((item) => item.title.toLowerCase().search(term.toLowerCase()) >= 0)
  )

  return (
    <Container>
      <p>2 tarefas marcadas como: 'todas' e {term}</p>
      <ul>
        {TaskFilter().map((t) => (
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
