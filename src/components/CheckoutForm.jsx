
import { useState } from 'react';

const INITIAL_CUSTOMER = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: {
    city: '',
    street: '',
    building: '',
  },
};

function CheckoutForm() {
  const [customer, setCustomer] = useState(INITIAL_CUSTOMER);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Derived values
  const fullName =
    `${customer.firstName} ${customer.lastName}`.trim();

  const isFormValid =
    customer.firstName.trim() !== '' &&
    customer.lastName.trim() !== '' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) &&
    customer.phone.trim() !== '' &&
    Object.values(customer.address).every(
      value => value.trim() !== ''
    );

  // Update personal information
  const handleChange = (event) => {
    const { name, value } = event.target;

    setCustomer(prev => ({
      ...prev,
      [name]: value,
    }));

    setIsSubmitted(false);
  };

  // Update nested address
  const handleAddressChange = (event) => {
    const { name, value } = event.target;

    setCustomer(prev => ({
      ...prev,
      address: {
        ...prev.address,
        [name]: value,
      },
    }));

    setIsSubmitted(false);
  };

  // Reset form
  const handleReset = () => {
    setCustomer(INITIAL_CUSTOMER);
    setIsSubmitted(false);
  };

  // Submit form
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isFormValid) return;

    console.log('Order details:', customer);

    setIsSubmitted(true);
  };

  return (
    <section className="checkout">
      <h2>Customer Checkout</h2>

      <form onSubmit={handleSubmit}>
        <h3>Personal Information</h3>

        <div className="form-group">
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            name="firstName"
            value={customer.firstName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Last Name</label>
          <input
            id="lastName"
            name="lastName"
            value={customer.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            value={customer.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            name="phone"
            value={customer.phone}
            onChange={handleChange}
            required
          />
        </div>

        <h3>Shipping Address</h3>

        <div className="form-group">
          <label htmlFor="city">City</label>
          <select
            id="city"
            name="city"
            value={customer.address.city}
            onChange={handleAddressChange}
            required
          >
            <option value="">Select City</option>
            <option value="Cairo">Cairo</option>
            <option value="Giza">Giza</option>
            <option value="Alexandria">Alexandria</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="street">Street</label>
          <input
            id="street"
            name="street"
            value={customer.address.street}
            onChange={handleAddressChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="building">Building</label>
          <input
            id="building"
            name="building"
            value={customer.address.building}
            onChange={handleAddressChange}
            required
          />
        </div>

        <hr />

        <h3>Order Summary</h3>

        <p>Customer: {fullName || '—'}</p>

        <p>
          Shipping City: {customer.address.city || '—'}
        </p>

        <p>
          Form Status: {isFormValid ? 'Valid' : 'Incomplete'}
        </p>

        <div className="form-actions">
          <button type="submit" disabled={!isFormValid}>
            Place Order
          </button>

          <button type="button" onClick={handleReset}>
            Reset Form
          </button>
        </div>

        {isSubmitted && (
          <p className="success-message" role="status">
            Order submitted successfully!
          </p>
        )}
      </form>
    </section>
  );
}

export default CheckoutForm;
