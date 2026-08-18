import styled from "styled-components";
import { cores } from "../../styles";

import { Props } from ".";

type PropsNoLabelNoNumber = Omit<Props, 'counter' | 'label'>

export const Card = styled.div<PropsNoLabelNoNumber>`
  padding: 8px;
  color: ${(props) => (props.ativo ? cores.azul : cores.cinzaEscuro)};
  background-color: ${cores.branco};
  border: solid 1px ${(props) => (props.ativo ? cores.azul : cores.cinzaEscuro)};
  border-radius: 10px;
`;

export const Counter = styled.div`
  font-weight: bold;
  font-size: 24px;
`;
export const Label = styled.div`
  font-size: 14px;
`;
