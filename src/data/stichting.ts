// De gegevens en teksten van de stichting staan per pagina in src/content, zodat ze in
// Pages CMS onder de juiste pagina staan. Hier worden ze samengevoegd tot één object.
import gegevens from '../content/stichting.json';
import waaromEerder from '../content/waarom-eerder.json';
import komInActie from '../content/kom-in-actie.json';
import anbi from '../content/anbi.json';

export const stichting = { ...gegevens, ...waaromEerder, ...komInActie, ...anbi };
export default stichting;
