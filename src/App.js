import React, { useState, useEffect } from "react";
import VehicleList from "./components/VehicleList";
import AddVehicle from "./components/AddVehicle";
import axios from "axios";
import "./App.css";

const API_BASE_URL = "https://carlogix-3.onrender.com";

const App = () => {
	const [vehicles, setVehicles] = useState([]);
	const [showForm, setShowForm] = useState(false);

	useEffect(() => {
		axios
			.get(`${API_BASE_URL}/api/cars`)
			.then((response) => setVehicles(response.data))
			.catch((error) => console.error(error));
	}, []);

	const handleAddVehicle = (newVehicle) => {
		console.log("new vehicle", newVehicle);
		setVehicles((prevVehicles) => [...prevVehicles, newVehicle]);
	};

	const handleContactOwner = (email) => {
		alert(`Contacting the owner of the vehicle at ${email}`);
	};

	const handleDeleteVehicle = (vehicleId) => {
		console.log(`Deleting ${vehicleId}`);
		axios
			.delete(`${API_BASE_URL}/api/cars/${vehicleId}`)
			.then(() => {
				setVehicles((prevVehicles) =>
					prevVehicles.filter((vehicle) => vehicle._id !== vehicleId)
				);
			})
			.catch((error) => console.error(error));
	};

	const handleUpdateVehicle = async (updatedVehicle) => {
		try {
			const response = await axios.put(
				`${API_BASE_URL}/api/cars/${updatedVehicle._id}`,
				updatedVehicle
			);

			console.log("Vehicle updated successfully:", response.data);

			setVehicles((prevVehicles) =>
				prevVehicles.map((vehicle) =>
					vehicle._id === updatedVehicle._id ? response.data : vehicle
				)
			);
		} catch (error) {
			console.error("Error updating vehicle:", error);
		}
	};

	return (
		<div className="main-container">
			<h1 className="gfg">CARLOGIX</h1>
			<h1>Manage Cars Smarter</h1>

			<button onClick={() => setShowForm(!showForm)}>
				{showForm ? "Close" : "Add New Vehicle"}
			</button>

			<div>
				{showForm && <AddVehicle onAddVehicle={handleAddVehicle} />}

				{vehicles && (
					<VehicleList
						vehicles={vehicles}
						onDeleteVehicle={handleDeleteVehicle}
						onUpdateVehicle={handleUpdateVehicle}
						onContactOwner={handleContactOwner}
					/>
				)}
			</div>
		</div>
	);
};

export default App;
