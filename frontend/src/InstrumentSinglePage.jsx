import React, { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import axios from "axios";

export const InstrumentSinglePage = () => {
    const params = useParams();
    const id = params.instrumentId;
    const [instrument, setInstrument] = useState({});
    const [isPending, setPending] = useState(false);

    useEffect(() => {
        setPending(true);
        (async () => {
            try {
                const res = await axios.get(`http://localhost:3001/instruments/${id}`);
                setInstrument(res.data);
            } catch (error) {
                console.log(error);
            } finally {
                setPending(false);
            }
        })();
    }, [id]);

    return (
        <div className="p-5 m-auto text-center content">
            {isPending || !instrument.id ? (
                <div className="spinner-border"></div>
            ) : (
                <div className="card p-3 mx-auto" style={{ maxWidth: "600px" }}>
                    <div className="card-body">
                        <h5 className="card-title">{instrument.name}</h5>
                        <div className="lead">Márka: {instrument.brand}</div>
                        <div className="lead text-danger">Ár: {instrument.price.toLocaleString()} Ft</div>
                        <div className="lead">Raktáron: {instrument.quantity} db</div>
                        <br />
                        <img
                            alt={instrument.name}
                            className="img-fluid rounded"
                            style={{ maxHeight: "400px" }}
                            src={instrument.imageURL || "https://placehold.co/400x800"}
                        />
                    </div>
                    <div className="mt-3">
                        <NavLink to={"/"}>
                            <i className="bi bi-arrow-left-circle fs-4"></i>
                        </NavLink>
                        &nbsp;&nbsp;&nbsp;
                        <NavLink to={"/mod-instrument/" + instrument.id}>
                            <i className="bi bi-pencil-square fs-4"></i>
                        </NavLink>
                    </div>
                </div>
            )}
        </div>
    );
};