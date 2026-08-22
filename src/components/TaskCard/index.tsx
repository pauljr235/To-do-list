import { useState } from "react";
import { ActionBar, Button, ButtonCancelarRemover, ButtonSalvar, Card, Description, Tag, Title } from "./styles";

import * as enums from '../../utils/enums/TaskCard'
import Task from "../../models/Task";
import { useDispatch } from "react-redux";
import { remove } from "../../store/reducers/tasks";

type Props = Task

const TaskCard = ({ title, priority, status, description, id }: Props) => {
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(false);

  return (
    <Card>
      <Title>{title}</Title>
      <Tag parameter="priority" priority={priority}>{priority}</Tag>
      <Tag parameter="status" status={status}>{status}</Tag>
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
            <ButtonCancelarRemover onClick={() => dispatch(remove(id))}>Remover</ButtonCancelarRemover>
          </>
        )}
      </ActionBar>
    </Card>
  );
};

export default TaskCard;
