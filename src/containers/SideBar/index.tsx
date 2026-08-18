import CardFilter from "../../components/CardFilter";
import { Aside, Filter, FilterBar } from "./styles";

export const Props = {
    
}

const SideBar = () => (
  <aside>
    <Aside>
      <FilterBar type="text" placeholder="Procurar" />
      <Filter>
        <CardFilter />
        <CardFilter />
        <CardFilter />
        <CardFilter />
        <CardFilter />
        <CardFilter ativo />
      </Filter>
    </Aside>
  </aside>
);

export default SideBar;
