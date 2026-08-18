import styled from "styled-components";
import { cores } from "../../styles";

import { Props } from ".";

export const Card = styled.div<Props>`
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
