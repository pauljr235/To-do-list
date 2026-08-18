import { useState } from "react";
import { ActionBar, Button, Card, Description, Tag, Title } from "./styles";

type Props = {
  title: string;
  priority: string;
  status: string;
  description: string;
};

const TaskCard = ({ title, priority, status, description }: Props) => {
  const [editing, setEditing] = useState(false);

  return (
    <Card>
      <Title>{title}</Title>
      <Tag>{priority}</Tag>
      <Tag>{status}</Tag>
      <Description value={description} />
      <ActionBar>
        {editing ? (
          <>
            <Button>Salvar</Button>
            <Button onClick={() => setEditing(false)}>Cancelar</Button>
          </>
        ) : (
          <>
            <Button onClick={() => setEditing(true)}>Editar</Button>
            <Button>Remover</Button>
          </>
        )}
      </ActionBar>
    </Card>
  );
};

export default TaskCard;
