import { Card, Counter, Label } from "./styles"

export type Props = {
    ativo?: boolean
} 

const CardFilter = ({ativo}: Props) => (
    <Card ativo={ativo}>
        <Counter>3</Counter>
        <Label>pendente</Label>
    </Card>
)

export default CardFilter