import { CATEGORY_TILES, type Filter } from "../data/products";
import { pictureName } from "../lib/assets";
import { useLang } from "../lib/i18n";
import { Picture } from "./Picture";

interface Props {
  onPick: (f: Filter) => void;
}

/** Round category photos above the shop. */
export function Categories({ onPick }: Props) {
  const { t } = useLang();
  return (
    <div className="wrap cats" id="cats">
      {CATEGORY_TILES.map(([id, f]) => (
        <button key={f} onClick={() => onPick(f)}>
          <Picture name={pictureName(id)} />
          {t(f)}
        </button>
      ))}
    </div>
  );
}
