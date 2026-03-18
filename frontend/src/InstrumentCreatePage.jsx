import { useNavigate } from "react-router-dom";
import axios from "axios";

export const InstrumentCreatePage = () => {
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const response = await axios.post("http://localhost:3001/instruments", {
                name: event.target.elements.name.value,
                brand: event.target.elements.brand.value,
                price: Number(event.target.elements.price.value),
                quantity: Number(event.target.elements.quantity.value),
                imageURL: event.target.elements.imageURL.value
            });

            alert(JSON.stringify(response.data, null, 2));
            navigate("/");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="p-5 content bg-light text-center">
            <h2>Új hangszer</h2>
            <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "600px" }}>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Hangszer neve:</label>
                    <div className="col-sm-9">
                        <input type="text" name="name" className="form-control" required />
                    </div>
                </div>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Márka:</label>
                    <div className="col-sm-9">
                        <input type="text" name="brand" className="form-control" required />
                    </div>
                </div>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Ár (Ft):</label>
                    <div className="col-sm-9">
                        <input type="number" name="price" className="form-control" required />
                    </div>
                </div>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Darabszám:</label>
                    <div className="col-sm-9">
                        <input type="number" name="quantity" className="form-control" required />
                    </div>
                </div>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Kép URL:</label>
                    <div className="col-sm-9">
                        <input type="text" name="imageURL" className="form-control" />
                    </div>
                </div>

                <button type="submit" className="btn btn-success">
                    Küldés
                </button>
            </form>
        </div>
    );
};