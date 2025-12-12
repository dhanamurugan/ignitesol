import { useI18n } from "../contexts/I18nContext";
import CategoryButton from "../components/CategoryButton";

export default function Home() {
  const { loca } = useI18n();
  return (
    <div className="page home">
      <h1 className="title">{loca.title}</h1>
      <p className="desc">{loca.desc}</p>

      <section className="categories">
        {loca.categories.map((cat) => (
          <CategoryButton key={cat} name={cat} />
        ))}
      </section>
    </div>
  );
}
