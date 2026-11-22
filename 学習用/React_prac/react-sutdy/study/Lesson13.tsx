
import "./../css/Lesson13_style.css";

type Spot = {
    id: number;
    name: string;
    description: string;
};

const prices: number[] = [
    120,
    230,
    400
]

const spots: Spot[] = [
    { id: 1, name: "スポットA", description: "聖地の説明A" },
    { id: 2, name: "スポットB", description: "聖地の説明B" },
    { id: 3, name: "スポットC", description: "聖地の説明C" },
    { id: 4, name: "スポットD", description: "聖地の説明D" },
    { id: 5, name: "スポットE", description: "聖地の説明E" },
    { id: 6, name: "スポットF", description: "聖地の説明F" },
];

export function Lesson13_html() {
    return (
        <main className="lesson13-container">
            <h1 className="lesson13-title">
                アニメ聖地スポット一覧
            </h1>

            <div className="lesson13-grid">
                {spots.map((spot) => (
                    <article
                        className="lesson13-card"
                        key={spot.id}
                    >
                        <h2>{spot.name}</h2>
                        <p>{spot.description}</p>
                    </article>
                ))}

                {
                    prices.map((price) => (
                        <h3>
                            {price}
                        </h3>
                    ))
                }
            </div>
        </main>
    );
}
