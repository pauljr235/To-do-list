import styled from "styled-components"
import { cores } from "../../styles"

export type TagProps = {
    priority?: string
    status?: string
}

function changeTagColor(props: TagProps): string{
    if('status' in props){
        if(props.status === 'pendente') return cores.amarelo
        if(props.status === 'concluída') return cores.verde
    } else if ('priority' in props){
        if(props.priority === 'urgente') return cores.vermelho
        if(props.priority === 'importante') return cores.laranja
    }
    return cores.cinzaClaro
}


export const Card = styled.div`
    background-color: ${cores.branco};
    box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
    padding: 16px;
    margin-bottom: 32px;
    border-radius: 8px;
`
export const Title = styled.h3`
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 14px;
`

export const Tag = styled.div<TagProps>`
    padding: 4px 8px;
    color: ${cores.branco};
    background-color: ${(props) => changeTagColor(props)};
    font-weight: bold;
    font-size: 10px;
    display: inline-block;
    border-radius: 8px;
    margin-right: 16px;
`

export const Description = styled.textarea`
    color: ${cores.cinzaEscuro};
    font-size: 14px;
    line-height: 24px;
    font-family: 'Roboto Mono', monospace;
    display: block;
    width: 100%;
    margin-top: 16px;
    margin-bottom: 16px;
    resize: none;
    border: none;
    background-color: transparent;
`
export const ActionBar = styled.div`
    border-top: 2px solid rgba(0, 0, 0, 0.1);
    padding-top: 16px;
`

export const Button = styled.button`
    font-weight: bold;
    font-size: 12px;
    color: ${cores.branco};
    background-color: ${cores.chumbo};
    padding: 6px 12px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    margin-right: 8px;
    margin-top: 18px;
`

export const ButtonSalvar = styled(Button)`
    background-color: ${cores.verde};
`
export const ButtonCancelarRemover = styled(Button)`
    background-color: ${cores.vermelho};
`