import React, { useState } from 'react';
import PropTypes from 'prop-types';

const PaymentModal = ({ amount, onPaymentSuccess, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCardDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Basic validation
    if (cardDetails.cardNumber.length < 16 || !cardDetails.expiryDate || cardDetails.cvv.length < 3 || !cardDetails.nameOnCard) {
      setError('Please fill in all card details correctly.');
      setLoading(false);
      return;
    }

    // Simulate payment processing delay
    setTimeout(() => {
      // Mock 90% success rate
      if (Math.random() > 0.1) {
        // Generate a mock transaction ID
        const transactionId = `txn_${Math.random().toString(36).substr(2, 9)}_${Date.now()}`;
        onPaymentSuccess({
          transactionId,
          paymentStatus: 'completed'
        });
      } else {
        setError('Payment declined by the bank. Please try another card.');
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-[60]">
      <div className="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-md w-full">
        <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <div className="sm:flex sm:items-start">
            <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
              <h3 className="text-lg leading-6 font-medium text-gray-900 border-b pb-2">
                Complete Payment
              </h3>
              
              <div className="mt-4 mb-6 bg-indigo-50 p-4 rounded-lg flex justify-between items-center border border-indigo-100">
                <span className="text-indigo-800 font-medium">Total Amount:</span>
                <span className="text-2xl font-bold text-indigo-600">₹{amount}</span>
              </div>

              {error && (
                <div className="mb-4 bg-red-50 border-l-4 border-red-400 p-4">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              <form onSubmit={handlePayment} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name on Card</label>
                  <input
                    type="text"
                    name="nameOnCard"
                    value={cardDetails.nameOnCard}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="John Doe"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={cardDetails.cardNumber}
                    onChange={handleChange}
                    maxLength="16"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="0000 0000 0000 0000"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={cardDetails.expiryDate}
                      onChange={handleChange}
                      maxLength="5"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="MM/YY"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">CVV</label>
                    <input
                      type="password"
                      name="cvv"
                      value={cardDetails.cvv}
                      onChange={handleChange}
                      maxLength="4"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="123"
                      required
                    />
                  </div>
                </div>

                <div className="pt-4 flex flex-col space-y-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${loading ? 'opacity-75 cursor-wait' : ''}`}
                  >
                    {loading ? 'Processing...' : `Pay ₹${amount}`}
                  </button>
                  <button
                    type="button"
                    onClick={onCancel}
                    disabled={loading}
                    className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
                  >
                    Cancel
                  </button>
                </div>
              </form>
              <p className="mt-4 text-xs text-center text-gray-500">
                This is a mock payment interface for demonstration purposes. No real charges will be made.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

PaymentModal.propTypes = {
  amount: PropTypes.number.isRequired,
  onPaymentSuccess: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired
};

export default PaymentModal;
