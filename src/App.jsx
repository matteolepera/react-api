import { useEffect, useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import Card from "../src/components/Card"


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
              <img src="/src/assets/img/oscar-logo.png" alt="Logo" width="50" height="40" className="d-inline-block align-text-center" />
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
                <Card
                  actres={actres} />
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
