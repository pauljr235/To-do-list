import { useState } from "react";
import { ActionBar, Button, ButtonCancelarRemover, ButtonSalvar, Card, Description, Tag, Title } from "./styles";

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
      <Tag priority={priority}>{priority}</Tag>
      <Tag status={status}>{status}</Tag>
      <Description value={description} />
      <ActionBar>
        {editing ? (
          <>
            <ButtonSalvar>Salvar</ButtonSalvar>
            <ButtonCancelarRemover onClick={() => setEditing(false)}>Cancelar</ButtonCancelarRemover>
          </>
        ) : (
          <>
            <Button onClick={() => setEditing(true)}>Editar</Button>
            <ButtonCancelarRemover>Remover</ButtonCancelarRemover>
          </>
        )}
      </ActionBar>
    </Card>
  );
};

export default TaskCard;
