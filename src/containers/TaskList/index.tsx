import TaskCard from "../../components/TaskCard";
import { Container } from "./styles";

const tasks = [
  {
    title: 'Estudar programação',
    priority: 'importante',
    status: 'pendente',
    description: 'Aprofundar em estruturas de repetição'
  },
  {
    title: 'Pagar a conta da internet',
    priority: 'urgente',
    status: 'concluída',
    description: 'Baixar a fatura'
  },
    {
    title: 'Ir ao mercado',
    priority: 'normal',
    status: 'pendente',
    description: 'Comprar produtos de limpezar e Carne'
  }

]

const TaskList = () => (
  <Container>
    <p>2 tarefas marcadas como: 'todas' e 'termo'</p>
    <ul>
      {tasks.map((t) => (
      <li key={t.title}>
        <TaskCard title={t.title} priority={t.priority} status={t.status} description={t.description} />
      </li>
      ))}
    </ul>
  </Container>
);

export default TaskList;
