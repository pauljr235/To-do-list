import styled from "styled-components"
import { cores } from "../../styles"

import * as enums from '../../utils/enums/TaskCard'

export type TagProps = {
    priority?: enums.Prioridade
    status?: enums.Status
    parameter: 'status' | 'priority'
}

function changeTagColor(props: TagProps): string{
    if(props.parameter === 'status'){
        if(props.status === enums.Status.PENDENTE) return cores.amarelo
        if(props.status === enums.Status.CONCLUIDA) return cores.verde
    } else {
        if(props.priority === enums.Prioridade.URGENTE) return cores.vermelho
        if(props.priority === enums.Prioridade.IMPORTANTE) return cores.laranja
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