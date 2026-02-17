import { useState } from "react";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  serviceType: "",
  pickup: "",
  dropoff: "",
  date: "",
  passengers: ""
};

function validate(values) {
  const errors = {};

  if (!values.fullName.trim()) errors.fullName = "Full name is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^\d{10}$/.test(values.phone)) {
    errors.phone = "Phone must be 10 digits.";
  }

  if (!values.serviceType) errors.serviceType = "Select a service.";
  if (!values.pickup.trim()) errors.pickup = "Pickup location is required.";
  if (!values.dropoff.trim()) errors.dropoff = "Dropoff location is required.";
  if (!values.date) errors.date = "Pickup date is required.";

  if (!values.passengers) {
    errors.passengers = "Number of passengers is required.";
  } else if (Number(values.passengers) < 1 || Number(values.passengers) > 6) {
    errors.passengers = "Passengers must be between 1 and 6.";
  }

  return errors;
}

function Booking() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setSuccess("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const foundErrors = validate(formData);

    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      setSuccess("");
      return;
    }

    setErrors({});
    setSuccess("Ride booked successfully. We will contact you soon.");
    setFormData(initialForm);
  };

  return (
    <section className="page">
      <h2>Book a Ride</h2>
      <form className="booking-form" onSubmit={handleSubmit} noValidate>
        <label>
          Full Name
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
          />
          {errors.fullName && <small className="error">{errors.fullName}</small>}
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <small className="error">{errors.email}</small>}
        </label>

        <label>
          Phone (10 digits)
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <small className="error">{errors.phone}</small>}
        </label>

        <label>
          Service Type
          <select
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
          >
            <option value="">Select one</option>
            <option value="city">City Ride</option>
            <option value="airport">Airport Transfer</option>
            <option value="outstation">Outstation</option>
            <option value="hourly">Hourly Rental</option>
          </select>
          {errors.serviceType && (
            <small className="error">{errors.serviceType}</small>
          )}
        </label>

        <label>
          Pickup Location
          <input
            type="text"
            name="pickup"
            value={formData.pickup}
            onChange={handleChange}
          />
          {errors.pickup && <small className="error">{errors.pickup}</small>}
        </label>

        <label>
          Dropoff Location
          <input
            type="text"
            name="dropoff"
            value={formData.dropoff}
            onChange={handleChange}
          />
          {errors.dropoff && <small className="error">{errors.dropoff}</small>}
        </label>

        <label>
          Pickup Date
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
          {errors.date && <small className="error">{errors.date}</small>}
        </label>

        <label>
          Passengers
          <input
            type="number"
            name="passengers"
            min="1"
            max="6"
            value={formData.passengers}
            onChange={handleChange}
          />
          {errors.passengers && (
            <small className="error">{errors.passengers}</small>
          )}
        </label>

        <button type="submit">Confirm Booking</button>
        {success && <p className="success">{success}</p>}
      </form>
    </section>
  );
}

export default Booking;
