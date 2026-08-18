import CardFilter from "../../components/CardFilter";
import { Aside, Filter, FilterBar } from "./styles";


const SideBar = () => (
  <aside>
    <Aside>
      <FilterBar type="text" placeholder="Procurar" />
      <Filter>
        <CardFilter counter={1} label={'pendente'} />
        <CardFilter counter={2} label={'concluída'} />
        <CardFilter counter={3} label={'urgentes'} />
        <CardFilter counter={4} label={'importantes'} />
        <CardFilter counter={5} label={'normal'} />
        <CardFilter counter={10} label={'todas'} ativo />
      </Filter>
    </Aside>
  </aside>
);

export default SideBar;
