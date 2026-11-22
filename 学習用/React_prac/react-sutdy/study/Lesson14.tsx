
import "./../css/Lesson14_style.css";

type SpotCardProps = {
    name: string;
    description: string;
    imageUrl: string;
    imageAlt: string;
};

export function SpotCard({
    name,
    description,
    imageUrl,
    imageAlt,
}: SpotCardProps) {
    return (
        <article className="lesson14-card">
            <img
                className="lesson14-card__image"
                src={imageUrl}
                alt={imageAlt}
            />

            <div className="lesson14-card__content">
                <h2>{name}</h2>
                <p>{description}</p>
            </div>
        </article>
    );
}
