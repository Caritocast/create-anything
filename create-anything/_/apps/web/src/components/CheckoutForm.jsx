import React, { useState } from 'react';

export default function CheckoutForm() {
  const [formData, setFormData] = useState({
    // Información de envío
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Colombia',
    // Información de tarjeta
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    // Términos
    agreeTerms: false,
  });

  const [step, setStep] = useState(1); // 1: Envío, 2: Pago, 3: Confirmación

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const formatCardNumber = (value) => {
    return value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
  };

  const formatExpiryDate = (value) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData(prev => ({ ...prev, cardNumber: formatted }));
  };

  const handleExpiryChange = (e) => {
    const formatted = formatExpiryDate(e.target.value);
    setFormData(prev => ({ ...prev, expiryDate: formatted }));
  };

  const handleCVVChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4);
    setFormData(prev => ({ ...prev, cvv: value }));
  };

  const validateShipping = () => {
    return formData.fullName && formData.email && formData.phone && 
           formData.address && formData.city && formData.state && formData.zipCode;
  };

  const validatePayment = () => {
    return formData.cardName && formData.cardNumber && 
           formData.expiryDate && formData.cvv && formData.agreeTerms;
  };

  const handleNextStep = () => {
    if (step === 1 && validateShipping()) {
      setStep(2);
    }
  };

  const handleSubmitOrder = () => {
    if (validatePayment()) {
      setStep(3);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Indicator */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
              step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              1
            </div>
            <p className="text-sm mt-2 text-gray-600">Envío</p>
          </div>
          
          <div className={`flex-1 h-1 ${step > 1 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
          
          <div className="flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
              step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              2
            </div>
            <p className="text-sm mt-2 text-gray-600">Pago</p>
          </div>

          <div className={`flex-1 h-1 ${step > 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
          
          <div className="flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
              step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              ✓
            </div>
            <p className="text-sm mt-2 text-gray-600">Confirmación</p>
          </div>
        </div>
      </div>

      {/* Step 1: Shipping Information */}
      {step === 1 && (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">
            📍 Información de Envío
          </h2>

          <form className="space-y-6">
            {/* Nombre Completo */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nombre Completo *
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Juan Pérez García"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Email y Teléfono */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Correo Electrónico *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="juan@example.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+57 300 123 4567"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* Dirección */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Dirección Completa *
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Calle 123 #45-67, Apartamento 890"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Ciudad, Departamento, Código Postal */}
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Ciudad *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Bogotá"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Departamento *
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Cundinamarca"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Código Postal *
                </label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  placeholder="110111"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* País */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                País
              </label>
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option>Colombia</option>
                <option>México</option>
                <option>Argentina</option>
                <option>Chile</option>
                <option>Perú</option>
                <option>Venezuela</option>
                <option>Ecuador</option>
                <option>Brasil</option>
              </select>
            </div>

            {/* Botón Continuar */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={handleNextStep}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors transform hover:scale-105"
              >
                Continuar al Pago →
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Step 2: Payment Information */}
      {step === 2 && (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">
            💳 Información de Pago
          </h2>

          <form className="space-y-6">
            {/* Resumen del Envío */}
            <div className="bg-blue-50 rounded-lg p-4 mb-6 border-l-4 border-blue-600">
              <h3 className="font-semibold text-gray-900 mb-2">Envío a:</h3>
              <p className="text-gray-700 text-sm">
                <strong>{formData.fullName}</strong><br />
                {formData.address}<br />
                {formData.city}, {formData.state} {formData.zipCode}<br />
                {formData.country}
              </p>
            </div>

            {/* Nombre en la Tarjeta */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nombre en la Tarjeta *
              </label>
              <input
                type="text"
                name="cardName"
                value={formData.cardName}
                onChange={handleChange}
                placeholder="JUAN PEREZ"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 uppercase"
              />
            </div>

            {/* Número de Tarjeta */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Número de Tarjeta *
              </label>
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleCardNumberChange}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-lg tracking-widest"
              />
              <p className="text-xs text-gray-500 mt-1">Tarjetas Visa, Mastercard, American Express aceptadas</p>
            </div>

            {/* Fecha de Vencimiento y CVV */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Vencimiento (MM/AA) *
                </label>
                <input
                  type="text"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleExpiryChange}
                  placeholder="12/26"
                  maxLength="5"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  CVV/CVC *
                </label>
                <input
                  type="text"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleCVVChange}
                  placeholder="123"
                  maxLength="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* Términos y Condiciones */}
            <div className="bg-gray-50 rounded-lg p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="w-5 h-5 text-blue-600 rounded mt-1"
                />
                <span className="text-sm text-gray-700">
                  He leído y acepto los <strong>Términos y Condiciones</strong>, 
                  la <strong>Política de Privacidad</strong> y entiendo que seré cobrado 
                  en mi tarjeta de crédito/débito por el Smart Locker.
                </span>
              </label>
            </div>

            {/* Información de Seguridad */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              Tus datos de pago están encriptados y seguros (SSL 256-bit)
            </div>

            {/* Botones de Acción */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                ← Volver a Envío
              </button>
              <button
                type="button"
                onClick={handleSubmitOrder}
                disabled={!validatePayment()}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-semibold py-3 px-6 rounded-lg transition-colors transform hover:scale-105 disabled:cursor-not-allowed"
              >
                ✓ Confirmar Compra - $1,299.99
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Step 3: Order Confirmation */}
      {step === 3 && (
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg shadow-lg p-12 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-green-700 mb-4">
            ¡Compra Exitosa!
          </h2>

          <div className="bg-white rounded-lg p-8 mb-6 text-left max-w-md mx-auto">
            <h3 className="font-bold text-lg mb-4 text-gray-900">Detalles de tu Orden</h3>
            
            <div className="space-y-3 border-b pb-4 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Número de Orden:</span>
                <span className="font-semibold text-gray-900">#ORD-{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Producto:</span>
                <span className="font-semibold text-gray-900">Smart Locker Pro</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Precio:</span>
                <span className="font-semibold text-gray-900">$1,299.99</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Enviar a:</span>
                <span className="font-semibold text-gray-900">{formData.city}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tiempo de Entrega:</span>
                <span className="font-semibold text-blue-600">3-5 días hábiles</span>
              </div>
            </div>
          </div>

          <p className="text-gray-700 mb-6 max-w-md">
            Se ha enviado un correo de confirmación a <strong>{formData.email}</strong> 
            con todos los detalles de tu pedido y número de seguimiento.
          </p>

          <div className="flex flex-col gap-3 max-w-md mx-auto">
            <button
              onClick={() => window.location.href = '/'}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Volver al Inicio
            </button>
            <button
              onClick={() => window.print()}
              className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Imprimir Recibo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
