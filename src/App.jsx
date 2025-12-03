import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';


function App() {

  function fetchActress() {
    axios.get("https://lanciweb.github.io/demo/api/actresses/")
      .then((resp) => {
        console.log(resp.data);
      })
  }
  fetchActress();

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
          <h1>Attori:</h1>

          <div className="row row-cols-3 row-cols-md-3 g-4">
            {/* Card */}

            <div className="col">
              <div className="card">
                <img src="..." className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Nome Attore:</h5>
                  <p className="card-text">Descrizione:</p>
                </div>
              </div>
            </div>

            {/* End-Card */}


          </div>
        </div>
      </main>
    </>
  )
}

export default App
