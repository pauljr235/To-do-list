import { Card, Counter, Label } from "./styles"

export type Props = {
    ativo?: boolean
    counter: number
    label: string
} 

const CardFilter = ({ativo, counter, label}: Props) => (
    <Card ativo={ativo}>
        <Counter>{counter}</Counter>
        <Label>{label}</Label>
    </Card>
)

export default CardFilter