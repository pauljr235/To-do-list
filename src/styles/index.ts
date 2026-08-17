import styled, { createGlobalStyle } from "styled-components";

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