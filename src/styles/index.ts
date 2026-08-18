import styled, { createGlobalStyle } from "styled-components";

export const cores = {
    cinzaEscuro: '#5E5E5E',
    cinzaClaro: '#EEEEEE',
    branco: '#FCFCFC',
    azul: '#1E90FF',
    preto: '#000000',
    laranja: '#E1A32A',
    amarelo: '#F0C11A',
    chumbo: '#2F3640',
    vermelho: '#C23616',
    verde: '#44BD32'
}

export const GlobalCss = createGlobalStyle`

    *{
    padding: 0;
    margin: 0;
    box-sizing: border-box;
    font-family: 'Roboto, sans-serif';
    list-style: none;
    }
`;

export const Container = styled.div`
    display: grid;
    grid-template-columns: 224px auto;
`