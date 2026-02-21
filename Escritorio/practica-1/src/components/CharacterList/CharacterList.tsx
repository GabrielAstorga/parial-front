import type { People } from "../../type";
import { CharacterCard } from "../CharacterCard/CharacterCard";

export const CharacterList =(params: {people:People[]}) =>{

    return(
         <div className="lista">
      {params.people.map((c) => (
        <CharacterCard key={c.url} people={c} />
      ))}
      
    </div>
    )

}

