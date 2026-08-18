import styled from "styled-components";
import { cores } from "../../styles";


export const Aside = styled.aside`
    padding: 16px;
    height: 100vh;
    background-color: ${cores.cinzaClaro};
`

export const Filter = styled.div`
    display: grid; 
    grid-template-columns: 1fr 1fr;
    gap: 8px;
`
export const FilterBar = styled.input`
    border: 2px solid ${cores.cinzaEscuro};
    border-radius: 8px;
    padding: 8px;
    margin-bottom: 13px;
    width: 100%;
    font-size: 14px;
    font-weight: bold;
`
