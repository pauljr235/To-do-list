import { ActionBar, Button, Card, Description, Tag, Title } from "./styles";

const TaskCard = () => (
  <Card>
    <Title>Estudar programação</Title>
    <Tag>importante</Tag>
    <Tag>pendente</Tag>
    <Description>
      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Repellendus
      facilis enim, cupiditate blanditiis ab minima maiores in accusantium
      voluptatem veniam inventore est eius fuga temporibus quaerat mollitia
      voluptate, dignissimos eos.
    </Description>
    <ActionBar>
      <Button>Editar</Button>
      <Button>Remover</Button>
    </ActionBar>
  </Card>
);

export default TaskCard;
