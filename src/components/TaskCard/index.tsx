import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import {
  ActionBar,
  Button,
  ButtonCancelarRemover,
  ButtonSalvar,
  Card,
  Description,
  Tag,
  Title,
} from "./styles";

import Task from "../../models/Task";
import { useDispatch } from "react-redux";
import { remove, edit } from "../../store/reducers/tasks";

type Props = Task;

const TaskCard = ({
  title,
  priority,
  status,
  description: originalDescription,
  id,
}: Props) => {
  const dispatch = useDispatch();

  const [editing, setEditing] = useState(false);
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (originalDescription.length > 0) {
      setDescription(originalDescription);
    }
  }, [originalDescription]);

  function cancelDescription() {
    setEditing(false);
    setDescription(originalDescription);
  }

  return (
    <Card>
      <Title>{title}</Title>

      <Tag parameter="priority" priority={priority}>
        {priority}
      </Tag>

      <Tag parameter="status" status={status}>
        {status}
      </Tag>

      <Description
        disabled={!editing}
        value={description}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
          setDescription(e.target.value)
        }
      />

      <ActionBar>
        {editing ? (
          <>
            <ButtonSalvar
              onClick={() => {
                dispatch(
                  edit({
                    title,
                    priority,
                    status,
                    description,
                    id,
                  }),
                );

                setEditing(false);
              }}
            >
              Salvar
            </ButtonSalvar>

            <ButtonCancelarRemover onClick={cancelDescription}>
              Cancelar
            </ButtonCancelarRemover>
          </>
        ) : (
          <>
            <Button onClick={() => setEditing(true)}>
              Editar
            </Button>

            <ButtonCancelarRemover
              onClick={() => dispatch(remove(id))}
            >
              Remover
            </ButtonCancelarRemover>
          </>
        )}
      </ActionBar>
    </Card>
  );
};

export default TaskCard;