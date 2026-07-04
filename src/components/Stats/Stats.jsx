import "./Stats.css";
import stats from "../../data/stats";

function Stats() {
  return (
    <section className="stats">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div className="stat-card" key={item.id}>
            <div
              className="stat-icon"
              style={{
                background: item.color,
                color: item.iconColor,
              }}
            >
              <Icon />
            </div>

            <div>
              <h2>{item.number}</h2>
              <p>{item.title}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default Stats;
