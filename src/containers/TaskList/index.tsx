import TaskCard from "../../components/TaskCard";
import { Container } from "./styles";

import * as enums from '../../utils/enums/TaskCard'

const tasks = [
  {
    title: 'Estudar programação',
    priority: enums.Prioridade.IMPORTANTE,
    status: enums.Status.PENDENTE,
    description: 'Aprofundar em estruturas de repetição'
  },
  {
    title: 'Pagar a conta da internet',
    priority: enums.Prioridade.URGENTE,
    status: enums.Status.CONCLUIDA,
    description: 'Baixar a fatura'
  },
    {
    title: 'Ir ao mercado',
    priority: enums.Prioridade.NORMAL,
    status: enums.Status.PENDENTE,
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
