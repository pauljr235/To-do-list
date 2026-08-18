import styled, { createGlobalStyle } from "styled-components";

export const cores = {
    cinzaEscuro: '#5E5E5E',
    cinzaClaro: '#EEEEEE',
    branco: '#FCFCFC',
    azul: '#1E90FF'
}

export const GlobalCss = createGlobalStyle`

    *{
    padding: 0;
    margin: 0;
    box-sizing: border-box;
    font-family: 'Roboto, sans-serif';
    }
`;

export const Container = styled.div`
    display: grid;
    grid-template-columns: 224px auto;
`