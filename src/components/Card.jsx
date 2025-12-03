export default function Card({ actres }) {
    const { image, name, birth_year, nationality, biography, awards } = actres;
    return (
        <div className="card h-100">
            <img src={image} className="card-img-top" alt={name} />
            <div className="card-body">
                <h5 className="card-title">{actres.name}</h5>
                <p className="card-text">{`${birth_year}, ${nationality}`}</p>
                <h6 className="card-title">Biografia:</h6>
                <p className="card-text">{biography}</p>
                <h6 className="card-title">Riconoscimenti:</h6>
                <p className="card-text">{awards}</p>
            </div>
        </div>
    )
}