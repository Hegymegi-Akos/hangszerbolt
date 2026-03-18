import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export const InstrumentModPage = () => {
    const params = useParams();
    const id = params.instrumentId;
    const navigate = useNavigate();
    const [instrument, setInstrument] = useState({
        name: '',
        brand: '',
        price: 0,
        quantity: 0,
        imageURL: ''
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`http://localhost:3001/instruments/${id}`);
                setInstrument(response.data);
            } catch (error) {
                console.log('Hiba az adatok lekérésekor:', error);
            }
        };
        fetchData();
    }, [id]);

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setInstrument((prevState) => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        axios.put(`http://localhost:3001/instruments/${id}`, instrument)
            .then(() => {
                navigate("/");
            })
            .catch((error) => {
                console.log('Hiba a módosításkor:', error);
            });
    };

    return (
        <div className="p-5 content bg-light text-center">
            <h2>Hangszer módosítása</h2>
            <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "600px" }}>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Hangszer neve:</label>
                    <div className="col-sm-9">
                        <input type="text" name="name" className="form-control"
                            defaultValue={instrument.name} onChange={handleInputChange} />
                    </div>
                </div>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Márka:</label>
                    <div className="col-sm-9">
                        <input type="text" name="brand" className="form-control"
                            defaultValue={instrument.brand} onChange={handleInputChange} />
                    </div>
                </div>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Ár (Ft):</label>
                    <div className="col-sm-9">
                        <input type="number" name="price" className="form-control"
                            value={instrument.price} onChange={handleInputChange} />
                    </div>
                </div>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Darabszám:</label>
                    <div className="col-sm-9">
                        <input type="number" name="quantity" className="form-control"
                            value={instrument.quantity} onChange={handleInputChange} />
                    </div>
                </div>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Kép URL:</label>
                    <div className="col-sm-9">
                        <input type="text" name="imageURL" className="form-control"
                            defaultValue={instrument.imageURL} onChange={handleInputChange} />
                        <img src={instrument.imageURL} height="200px" alt={instrument.name}
                            className="mt-2" />
                    </div>
                </div>

                <button type="submit" className="btn btn-success">Mentés</button>
            </form>
        </div>
    );
};