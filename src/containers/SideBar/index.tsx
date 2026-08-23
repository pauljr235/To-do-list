import { useDispatch, useSelector } from "react-redux";
import type { ChangeEvent } from "react";
import CardFilter from "../../components/CardFilter";
import { Aside, Filter, FilterBar } from "./styles";
import { ChangeTerm } from "../../store/reducers/filters";
import { RootReducer } from "../../store";

const SideBar = () => {
  const dispatch = useDispatch();

  const { term } = useSelector(
    (state: RootReducer) => state.filters
  );

  return (
    <Aside>
      <div>
        <FilterBar
          type="text"
          placeholder="Procurar"
          value={term}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            dispatch(ChangeTerm(e.target.value))
          }
        />

        <Filter>
          <CardFilter counter={1} label={"pendente"} />
          <CardFilter counter={2} label={"concluída"} />
          <CardFilter counter={3} label={"urgentes"} />
          <CardFilter counter={4} label={"importantes"} />
          <CardFilter counter={5} label={"normal"} />
          <CardFilter counter={10} label={"todas"} ativo />
        </Filter>
      </div>
    </Aside>
  );
};

export default SideBar;