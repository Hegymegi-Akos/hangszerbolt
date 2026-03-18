import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';

export const InstrumentListPage = () => {
    const [instruments, setInstruments] = useState([]);
    const [isFetchPending, setFetchPending] = useState(false);

    useEffect(() => {
        setFetchPending(true);
        axios
            .get("http://localhost:3001/instruments")
            .then((response) => {
                setInstruments(response.data);
            })
            .catch(console.log)
            .finally(() => setFetchPending(false));
    }, []);

    return (
        <div className="p-5 m-auto text-center content bg-light">
            {isFetchPending ? (
                <div className="spinner-border"></div>
            ) : (
                <div>
                    <h2>Hangszerek</h2>
                    <div className="row justify-content-center">
                        {instruments.map((instrument) => (
                            <div className="card col-sm-3 d-inline-block m-1 p-2" key={instrument.id}>
                                <p className="fw-bold">{instrument.name}</p>
                                <p className="text-muted">Márka: {instrument.brand}</p>
                                <p className="text-danger">Ár: {instrument.price.toLocaleString()} Ft</p>
                                <p>Raktáron: {instrument.quantity} db</p>
                                <div className="card-body">
                                    <NavLink to={"/instruments/" + instrument.id}>
                                        <img
                                            alt={instrument.name}
                                            className="img-fluid"
                                            style={{ maxHeight: 200 }}
                                            src={instrument.imageURL || "https://placehold.co/400x800"}
                                        />
                                    </NavLink>
                                    <br /><br />
                                    <NavLink to={"/mod-instrument/" + instrument.id}>
                                        <i className="bi bi-pencil-square fs-5"></i>
                                    </NavLink>
                                    &nbsp;&nbsp;&nbsp;
                                    <NavLink to={"/del-instrument/" + instrument.id}>
                                        <i className="bi bi-trash3 fs-5 text-danger"></i>
                                    </NavLink>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};