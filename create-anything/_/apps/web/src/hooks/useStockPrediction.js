import { useCallback } from "react";
import { useStore } from "../store/useStore";

export const useStockPrediction = () => {
  const {
    setStockPrediction,
    setLoadingPrediction,
    isLoadingPrediction,
    stockPrediction,
  } = useStore();

  const predictStock = useCallback(
    async (productId, requestedQuantity, paymentMethod) => {
      setLoadingPrediction(true);

      try {
        const response = await fetch(
          "/integrations/chat-gpt/conversationgpt4",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              messages: [
                {
                  role: "system",
                  content:
                    "Eres un sistema de predicción de inventario para Smart Lockers. Analiza la disponibilidad de stock basándote en la cantidad solicitada y el método de pago. Responde con información realista sobre disponibilidad.",
                },
                {
                  role: "user",
                  content: `Necesito verificar la disponibilidad de stock para:
              - Producto: Smart Locker (ID: ${productId})
              - Cantidad solicitada: ${requestedQuantity}
              - Método de pago: ${paymentMethod}
              - Stock actual estimado: 50 unidades
              
              Por favor, predice si hay suficiente stock disponible y proporciona un nivel de confianza.`,
                },
              ],
              json_schema: {
                name: "stock_prediction",
                schema: {
                  type: "object",
                  properties: {
                    available: {
                      type: "boolean",
                    },
                    estimatedStock: {
                      type: "number",
                    },
                    confidence: {
                      type: "number",
                    },
                    message: {
                      type: "string",
                    },
                  },
                  required: [
                    "available",
                    "estimatedStock",
                    "confidence",
                    "message",
                  ],
                  additionalProperties: false,
                },
              },
            }),
          },
        );

        if (!response.ok) {
          throw new Error("Error al consultar la predicción de stock");
        }

        const data = await response.json();
        const prediction = JSON.parse(data.choices[0].message.content);

        setStockPrediction(prediction);
        return prediction;
      } catch (error) {
        console.error("Error en predicción de stock:", error);
        const fallbackPrediction = {
          available: requestedQuantity <= 50,
          estimatedStock: 50 - requestedQuantity,
          confidence: 0.8,
          message:
            requestedQuantity <= 50
              ? `Stock disponible. Quedarían ${50 - requestedQuantity} unidades.`
              : "Stock insuficiente. Cantidad solicitada excede el inventario disponible.",
        };
        setStockPrediction(fallbackPrediction);
        return fallbackPrediction;
      } finally {
        setLoadingPrediction(false);
      }
    },
    [setStockPrediction, setLoadingPrediction],
  );

  return {
    predictStock,
    isLoadingPrediction,
    stockPrediction,
  };
};
