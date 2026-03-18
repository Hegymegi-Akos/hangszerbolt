import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, NavLink } from 'react-router-dom';
import axios from "axios";

export const InstrumentDelPage = () => {
    const params = useParams();
    const id = params.instrumentId;
    const navigate = useNavigate();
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

    const handleDelete = (event) => {
        event.preventDefault();
        fetch(`http://localhost:3001/instruments/${id}`, {
            method: "DELETE",
        })
            .then(() => {
                navigate("/");
            })
            .catch(console.log);
    };

    return (
        <div className="p-5 m-auto text-center content">
            {isPending || !instrument.id ? (
                <div className="spinner-border"></div>
            ) : (
                <div className="card p-3 mx-auto" style={{ maxWidth: "600px" }}>
                    <div className="card-body">
                        <h5 className="card-title text-danger">Törlendő: {instrument.name}</h5>
                        <div className="lead">Márka: {instrument.brand}</div>
                        <div className="lead">Ár: {instrument.price.toLocaleString()} Ft</div>
                        <div className="lead">Raktáron: {instrument.quantity} db</div>
                        <br />
                        <img
                            alt={instrument.name}
                            className="img-fluid rounded"
                            style={{ maxHeight: "400px" }}
                            src={instrument.imageURL || "https://placehold.co/400x800"}
                        />
                    </div>
                    <form onSubmit={handleDelete}>
                        <div className="mt-3">
                            <NavLink to={"/"}>
                                <button type="button" className="btn btn-secondary me-2">
                                    <i className="bi bi-arrow-left"></i> Mégsem
                                </button>
                            </NavLink>
                            <button type="submit" className="btn btn-danger">
                                <i className="bi bi-trash3"></i> Törlés
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};