import { useEffect, useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';


function App() {
  const [actress, setActress] = useState([]);

  useEffect(() => {
    fetchActress();

  }, []);

  function fetchActress() {
    axios.get("https://lanciweb.github.io/demo/api/actresses/")
      .then((resp) => {
        setActress(resp.data);
      });
  }

  return (
    <>
      <header>
        <nav className="navbar" data-bs-theme="light">
          <div className="container-fluid">
            <a className="navbar-brand" href="#">
              <img src="/src/assets/oscar-logo.png" alt="Logo" width="50" height="40" className="d-inline-block align-text-center" />
            </a>
          </div>
        </nav>
      </header>

      <main>
        <div className="container">
          <h1>Attrici:</h1>

          <div className="row row-cols-3 row-cols-md-3 g-4">
            {/* Card */}
            {actress.map((actres) =>
              <div key={actres.id} className="col">
                <div className="card h-100">
                  <img src={actres.image} className="card-img-top" alt={actres.name} />
                  <div className="card-body">
                    <h5 className="card-title">{actres.name}</h5>
                    <p className="card-text">{`${actres.birth_year}, ${actres.nationality}`}</p>
                    <h6 className="card-title">Biografia:</h6>
                    <p className="card-text">{actres.biography}</p>
                    <h6 className="card-title">Riconoscimenti:</h6>
                    <p className="card-text">{actres.awards}</p>
                  </div>
                </div>
              </div>
            )}

            {/* End-Card */}


          </div>
        </div>
      </main>
    </>
  )
}

export default App
