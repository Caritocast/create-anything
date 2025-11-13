import React from "react";
import { useStore } from "../store/useStore";

const OrderSuccess = () => {
  const { product, orderForm, resetForm, resetOrder } = useStore();

  const total = product.price * orderForm.quantity;

  const handleNewOrder = () => {
    resetForm();
    resetOrder();
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto text-center">
      {/* Icono de éxito */}
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg
          className="w-8 h-8 text-green-500"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        ¡Pedido Confirmado!
      </h2>

      <p className="text-gray-600 mb-6">
        Tu pedido ha sido procesado exitosamente. Recibirás un email de
        confirmación en breve.
      </p>

      {/* Detalles del pedido */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
        <h3 className="font-semibold text-gray-900 mb-3">Resumen del Pedido</h3>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Producto:</span>
            <span className="font-medium">{product.name}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Cantidad:</span>
            <span className="font-medium">{orderForm.quantity}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Precio unitario:</span>
            <span className="font-medium">${product.price}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Método de pago:</span>
            <span className="font-medium">
              {orderForm.paymentMethod === "credit"
                ? "Tarjeta de Crédito"
                : "Tarjeta de Débito"}
            </span>
          </div>

          <hr className="my-2" />

          <div className="flex justify-between font-semibold text-lg">
            <span>Total:</span>
            <span className="text-blue-600">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Información de entrega */}
      <div className="bg-blue-50 rounded-lg p-4 mb-6">
        <h4 className="font-semibold text-blue-900 mb-2">
          Información de Entrega
        </h4>
        <p className="text-blue-800 text-sm">
          Tu Smart Locker será enviado a la dirección registrada en un plazo de
          3-5 días hábiles. Recibirás un código de seguimiento por email.
        </p>
      </div>

      {/* Botones de acción */}
      <div className="space-y-3">
        <button
          onClick={handleNewOrder}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
        >
          Realizar Nuevo Pedido
        </button>

        <button
          onClick={() => window.print()}
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors"
        >
          Imprimir Confirmación
        </button>
      </div>

      {/* Información de contacto */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          ¿Tienes preguntas? Contáctanos en{" "}
          <a
            href="mailto:soporte@smartlocker.com"
            className="text-blue-600 hover:underline"
          >
            soporte@smartlocker.com
          </a>
        </p>
      </div>
    </div>
  );
};

export default OrderSuccess;
