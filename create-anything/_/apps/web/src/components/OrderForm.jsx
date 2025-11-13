import React, { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import { useStockPrediction } from "../hooks/useStockPrediction";

const OrderForm = () => {
  const {
    product,
    orderForm,
    setOrderForm,
    isProcessingOrder,
    setProcessingOrder,
    setOrderComplete,
    stockPrediction,
    resetOrder,
  } = useStore();

  const { predictStock, isLoadingPrediction } = useStockPrediction();
  const [errors, setErrors] = useState({});
  const [showStockCheck, setShowStockCheck] = useState(false);

  // Validación de email
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validar formulario
  const validateForm = () => {
    const newErrors = {};

    if (!orderForm.name.trim()) {
      newErrors.name = "El nombre es requerido";
    }

    if (!orderForm.email.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!validateEmail(orderForm.email)) {
      newErrors.email = "Email inválido";
    }

    if (orderForm.quantity < 1) {
      newErrors.quantity = "La cantidad debe ser mayor a 0";
    }

    if (orderForm.quantity > 10) {
      newErrors.quantity = "Máximo 10 unidades por pedido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Verificar stock cuando cambie la cantidad o método de pago
  useEffect(() => {
    if (orderForm.quantity > 0 && showStockCheck) {
      const timer = setTimeout(() => {
        predictStock(product.id, orderForm.quantity, orderForm.paymentMethod);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [
    orderForm.quantity,
    orderForm.paymentMethod,
    predictStock,
    product.id,
    showStockCheck,
  ]);

  const handleInputChange = (field, value) => {
    setOrderForm({ [field]: value });

    // Limpiar error específico cuando el usuario empiece a escribir
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }

    // Activar verificación de stock después del primer cambio
    if (field === "quantity" && !showStockCheck) {
      setShowStockCheck(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Verificar stock antes de procesar
    if (!stockPrediction || !stockPrediction.available) {
      await predictStock(
        product.id,
        orderForm.quantity,
        orderForm.paymentMethod,
      );
      return;
    }

    setProcessingOrder(true);

    try {
      // Simular procesamiento de pago
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Simular éxito del pago
      setOrderComplete(true);

      console.log("Pedido procesado:", {
        product: product.name,
        customer: orderForm.name,
        email: orderForm.email,
        quantity: orderForm.quantity,
        paymentMethod: orderForm.paymentMethod,
        total: product.price * orderForm.quantity,
      });
    } catch (error) {
      console.error("Error procesando pedido:", error);
      alert("Error al procesar el pedido. Inténtalo de nuevo.");
    } finally {
      setProcessingOrder(false);
    }
  };

  const total = product.price * orderForm.quantity;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 max-w-md mx-auto">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Realizar Pedido</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Nombre */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre Completo *
          </label>
          <input
            type="text"
            value={orderForm.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.name ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Tu nombre completo"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email *
          </label>
          <input
            type="email"
            value={orderForm.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="tu@email.com"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Cantidad */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Cantidad *
          </label>
          <input
            type="number"
            min="1"
            max="10"
            value={orderForm.quantity}
            onChange={(e) =>
              handleInputChange("quantity", parseInt(e.target.value) || 1)
            }
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.quantity ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.quantity && (
            <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>
          )}
        </div>

        {/* Método de Pago */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Método de Pago *
          </label>
          <select
            value={orderForm.paymentMethod}
            onChange={(e) => handleInputChange("paymentMethod", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="credit">Tarjeta de Crédito</option>
            <option value="debit">Tarjeta de Débito</option>
          </select>
        </div>

        {/* Predicción de Stock */}
        {showStockCheck && (
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">
              Verificación de Stock
            </h4>

            {isLoadingPrediction ? (
              <div className="flex items-center text-blue-600">
                <svg
                  className="animate-spin -ml-1 mr-3 h-4 w-4 text-blue-600"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Verificando disponibilidad...
              </div>
            ) : stockPrediction ? (
              <div
                className={`flex items-start space-x-2 ${
                  stockPrediction.available ? "text-green-600" : "text-red-600"
                }`}
              >
                <svg
                  className={`w-5 h-5 mt-0.5 ${
                    stockPrediction.available
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  {stockPrediction.available ? (
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  ) : (
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  )}
                </svg>
                <div>
                  <p className="text-sm font-medium">
                    {stockPrediction.message}
                  </p>
                  <p className="text-xs mt-1">
                    Confianza: {Math.round(stockPrediction.confidence * 100)}%
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        )}

        {/* Total */}
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-medium text-gray-900">Total:</span>
            <span className="text-2xl font-bold text-blue-600">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Botón de Submit */}
        <button
          type="submit"
          disabled={
            isProcessingOrder ||
            isLoadingPrediction ||
            (stockPrediction && !stockPrediction.available)
          }
          className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
            isProcessingOrder ||
            isLoadingPrediction ||
            (stockPrediction && !stockPrediction.available)
              ? "bg-gray-400 cursor-not-allowed text-white"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {isProcessingOrder ? (
            <div className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Procesando Pago...
            </div>
          ) : (
            "Comprar Ahora"
          )}
        </button>
      </form>
    </div>
  );
};

export default OrderForm;
