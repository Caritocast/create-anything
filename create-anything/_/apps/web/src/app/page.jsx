import React from "react";
import { useStore } from "../store/useStore";
import ProductCard from "../components/ProductCard";
import CheckoutForm from "../components/CheckoutForm";
import OrderSuccess from "../components/OrderSuccess";

export default function HomePage() {
  const { product, orderComplete } = useStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">
                Smart Locker Store
              </h1>
            </div>

            <nav className="hidden md:flex space-x-6">
              <a
                href="#producto"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                Producto
              </a>
              <a
                href="#machine-learning"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                Machine Learning
              </a>
              <a
                href="#comprar"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                Comprar
              </a>
              <a
                href="#contacto"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                Contacto
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Revoluciona la Carga de tus
            <span className="text-blue-600 block">Dispositivos Móviles</span>
          </h2>

          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Descubre el futuro de la carga segura con nuestro Smart Locker. Una
            solución automatizada que combina seguridad, tecnología y
            conveniencia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#comprar"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Comprar Ahora
            </a>
            <a
              href="#producto"
              className="bg-white hover:bg-blue-50 text-blue-600 font-semibold py-3 px-8 rounded-lg border-2 border-blue-600 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Ver Detalles
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            ¿Por qué elegir Smart Locker?
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-blue-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Seguridad Total
              </h4>
              <p className="text-gray-600">
                Cerradura digital avanzada que protege tus dispositivos mientras
                se cargan.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Control por App
              </h4>
              <p className="text-gray-600">
                Gestiona tu Smart Locker desde tu smartphone con nuestra app
                intuitiva.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-purple-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Acceso QR
              </h4>
              <p className="text-gray-600">
                Acceso rápido y sin contacto mediante códigos QR únicos y
                seguros.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product and Order Section */}
      <section id="producto" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {orderComplete ? (
            <div className="max-w-2xl mx-auto">
              <OrderSuccess />
            </div>
          ) : (
            <div>
              <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
                <div id="comprar">
                  <ProductCard product={product} />
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    🛒 Completa tu Compra
                  </h2>
                  <p className="text-gray-600 mb-8">
                    Proporciona tus datos de envío y pago para recibir tu Smart Locker.
                  </p>
                  <CheckoutForm />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Technical Specs */}
      {!orderComplete && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Especificaciones Técnicas
            </h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Dimensiones
                </h4>
                <p className="text-gray-600">30cm x 25cm x 15cm</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Conectividad
                </h4>
                <p className="text-gray-600">WiFi, Bluetooth 5.0</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <h4 className="font-semibold text-gray-900 mb-2">Puertos</h4>
                <p className="text-gray-600">4x USB-C, 2x USB-A</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Alimentación
                </h4>
                <p className="text-gray-600">100-240V AC</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Machine Learning Section */}
      <section id="machine-learning" className="py-20 bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              🤖 Inteligencia Artificial Avanzada
            </h3>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-4">
              Nuestro Smart Locker integra algoritmos de Machine Learning de última generación que 
              aprenden continuamente, optimizando seguridad, eficiencia y experiencia del usuario.
            </p>
            <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-auto"></div>
          </div>

          {/* Key Metrics */}
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="group bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <div className="text-5xl font-black text-blue-200 mb-3">99.8%</div>
              <p className="text-sm font-semibold text-blue-50 mb-2">Precisión de Detección</p>
              <p className="text-xs text-blue-300">Intentos de acceso no autorizados identificados en tiempo real</p>
            </div>
            <div className="group bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <div className="text-5xl font-black text-green-200 mb-3">45%</div>
              <p className="text-sm font-semibold text-green-50 mb-2">Ahorro Energético</p>
              <p className="text-xs text-green-300">Reducción de consumo vs sistemas tradicionales</p>
            </div>
            <div className="group bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <div className="text-5xl font-black text-purple-200 mb-3">10M+</div>
              <p className="text-sm font-semibold text-purple-50 mb-2">Patrones/Segundo</p>
              <p className="text-xs text-purple-300">Análisis en tiempo real en el dispositivo</p>
            </div>
            <div className="group bg-gradient-to-br from-cyan-600 to-cyan-700 rounded-xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <div className="text-5xl font-black text-cyan-200 mb-3">24/7</div>
              <p className="text-sm font-semibold text-cyan-50 mb-2">Monitoreo Continuo</p>
              <p className="text-xs text-cyan-300">Aprendizaje sin interrupciones 365 días/año</p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {/* ML Feature 1 - Blue */}
              <div className="group bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-8 border border-blue-500 border-opacity-30 hover:border-opacity-100 hover:shadow-2xl transition-all duration-300 overflow-hidden">
                {/* Fondo decorativo */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400 opacity-10 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-300"></div>
                
                <div className="relative z-10">
                  {/* Icono mejorado */}
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  
                  <h4 className="text-2xl font-bold mb-4 text-blue-100">Detección de Anomalías</h4>
                  <p className="text-blue-200 mb-5 leading-relaxed">
                    Algoritmos de inteligencia artificial que monitorean en tiempo real, detectando 
                    intentos de acceso no autorizados con precisión del 99.8%.
                  </p>
                  <div className="bg-blue-900 bg-opacity-50 rounded-lg p-4 border border-blue-500 border-opacity-20">
                    <p className="font-semibold text-blue-300 mb-3">⚙️ Tecnología:</p>
                    <ul className="text-sm space-y-2 text-blue-200">
                      <li className="flex items-start"><span className="mr-3 text-blue-400">✓</span><span>Redes neuronales convolucionales (CNN)</span></li>
                      <li className="flex items-start"><span className="mr-3 text-blue-400">✓</span><span>Análisis en &lt;100ms</span></li>
                      <li className="flex items-start"><span className="mr-3 text-blue-400">✓</span><span>1.5M+ eventos/día procesados</span></li>
                      <li className="flex items-start"><span className="mr-3 text-blue-400">✓</span><span>Alertas instantáneas en la app</span></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* ML Feature 2 - Green */}
              <div className="group bg-gradient-to-br from-green-600 to-green-800 rounded-xl p-8 border border-green-500 border-opacity-30 hover:border-opacity-100 hover:shadow-2xl transition-all duration-300 overflow-hidden">
                {/* Fondo decorativo */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-400 opacity-10 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-300"></div>
                
                <div className="relative z-10">
                  {/* Icono mejorado */}
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  
                  <h4 className="text-2xl font-bold mb-4 text-green-100">Optimización de Energía</h4>
                  <p className="text-green-200 mb-5 leading-relaxed">
                    Predicción automática de patrones de uso para optimizar consumo energético
                    y extender significativamente la duración de la batería.
                  </p>
                  <div className="bg-green-900 bg-opacity-50 rounded-lg p-4 border border-green-500 border-opacity-20">
                    <p className="font-semibold text-green-300 mb-3">⚙️ Tecnología:</p>
                    <ul className="text-sm space-y-2 text-green-200">
                      <li className="flex items-start"><span className="mr-3 text-green-400">✓</span><span>Modelos LSTM para predicción de demanda</span></li>
                      <li className="flex items-start"><span className="mr-3 text-green-400">✓</span><span>Ahorro de batería: 45%</span></li>
                      <li className="flex items-start"><span className="mr-3 text-green-400">✓</span><span>Ajuste dinámico de rendimiento</span></li>
                      <li className="flex items-start"><span className="mr-3 text-green-400">✓</span><span>Dashboard de consumo en tiempo real</span></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* ML Feature 3 - Purple */}
              <div className="group bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-8 border border-purple-500 border-opacity-30 hover:border-opacity-100 hover:shadow-2xl transition-all duration-300 overflow-hidden">
                {/* Fondo decorativo */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-400 opacity-10 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-300"></div>
                
                <div className="relative z-10">
                  {/* Icono mejorado */}
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  
                  <h4 className="text-2xl font-bold mb-4 text-purple-100">Análisis Predictivo</h4>
                  <p className="text-purple-200 mb-5 leading-relaxed">
                    Predicción de eventos futuros basada en análisis de datos históricos para
                    mantenimiento preventivo y mejora continua de seguridad.
                  </p>
                  <div className="bg-purple-900 bg-opacity-50 rounded-lg p-4 border border-purple-500 border-opacity-20">
                    <p className="font-semibold text-purple-300 mb-3">⚙️ Tecnología:</p>
                  <ul className="text-sm space-y-2 text-purple-200">
                    <li className="flex items-start"><span className="mr-3 text-purple-400">✓</span><span>Modelos XGBoost para predicción</span></li>
                    <li className="flex items-start"><span className="mr-3 text-purple-400">✓</span><span>Análisis de 10M+ patrones históricos</span></li>
                    <li className="flex items-start"><span className="mr-3 text-purple-400">✓</span><span>Precisión predictiva del 94%</span></li>
                    <li className="flex items-start"><span className="mr-3 text-purple-400">✓</span><span>Recomendaciones de mantenimiento automático</span></li>
                  </ul>
                </div>
                </div>
              </div>

              {/* ML Feature 4 - Red/Orange */}
              <div className="group bg-gradient-to-br from-red-600 to-red-800 rounded-xl p-8 border border-red-500 border-opacity-30 hover:border-opacity-100 hover:shadow-2xl transition-all duration-300 overflow-hidden">
                {/* Fondo decorativo */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-400 opacity-10 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-300"></div>
                
                <div className="relative z-10">
                  {/* Icono mejorado */}
                  <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  
                  <h4 className="text-2xl font-bold mb-4 text-red-100">Reconocimiento Biométrico</h4>
                  <p className="text-red-200 mb-5 leading-relaxed">
                    Sistemas de aprendizaje profundo para reconocimiento facial y de huella
                    digital con seguridad de nivel empresarial certificada.
                  </p>
                  <div className="bg-red-900 bg-opacity-50 rounded-lg p-4 border border-red-500 border-opacity-20">
                    <p className="font-semibold text-red-300 mb-3">⚙️ Especificaciones:</p>
                    <ul className="text-sm space-y-2 text-red-200">
                      <li className="flex items-start"><span className="mr-3 text-red-400">✓</span><span>EER (Error Rate): 0.2%</span></li>
                      <li className="flex items-start"><span className="mr-3 text-red-400">✓</span><span>Autenticación en &lt;300ms</span></li>
                      <li className="flex items-start"><span className="mr-3 text-red-400">✓</span><span>500M+ templates procesados</span></li>
                      <li className="flex items-start"><span className="mr-3 text-red-400">✓</span><span>Certificación ISO 27001 y FIPS 140-2</span></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* ML Feature 5 - Indigo */}
              <div className="group bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-xl p-8 border border-indigo-500 border-opacity-30 hover:border-opacity-100 hover:shadow-2xl transition-all duration-300 overflow-hidden">
                {/* Fondo decorativo */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-400 opacity-10 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-300"></div>
                
                <div className="relative z-10">
                  {/* Icono mejorado */}
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  
                  <h4 className="text-2xl font-bold mb-4 text-indigo-100">Recomendaciones Inteligentes</h4>
                  <p className="text-indigo-200 mb-5 leading-relaxed">
                    Sugerencias personalizadas basadas en comportamiento y preferencias
                    de carga de cada usuario con algoritmos colaborativos.
                  </p>
                  <div className="bg-indigo-900 bg-opacity-50 rounded-lg p-4 border border-indigo-500 border-opacity-20">
                    <p className="font-semibold text-indigo-300 mb-3">⚙️ Inteligencia Personalizada:</p>
                    <ul className="text-sm space-y-2 text-indigo-200">
                      <li className="flex items-start"><span className="mr-3 text-indigo-400">✓</span><span>98% de satisfacción de usuario</span></li>
                      <li className="flex items-start"><span className="mr-3 text-indigo-400">✓</span><span>50+ variables analizadas por usuario</span></li>
                      <li className="flex items-start"><span className="mr-3 text-indigo-400">✓</span><span>CTR (Click-Through Rate): 32%</span></li>
                      <li className="flex items-start"><span className="mr-3 text-indigo-400">✓</span><span>Mejora de experiencia: +67%</span></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* ML Feature 6 - Cyan */}
              <div className="group bg-gradient-to-br from-cyan-600 to-cyan-800 rounded-xl p-8 border border-cyan-500 border-opacity-30 hover:border-opacity-100 hover:shadow-2xl transition-all duration-300 overflow-hidden">
                {/* Fondo decorativo */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400 opacity-10 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-300"></div>
                
                <div className="relative z-10">
                  {/* Icono mejorado */}
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3v-6" />
                    </svg>
                  </div>
                  
                  <h4 className="text-2xl font-bold mb-4 text-cyan-100">Sincronización en Nube</h4>
                  <p className="text-cyan-200 mb-5 leading-relaxed">
                    Aprendizaje distribuido que sincroniza datos con la nube para
                    mejora continua de modelos sin comprometer privacidad del usuario.
                  </p>
                  <div className="bg-cyan-900 bg-opacity-50 rounded-lg p-4 border border-cyan-500 border-opacity-20">
                    <p className="font-semibold text-cyan-300 mb-3">⚙️ Infraestructura Cloud:</p>
                    <ul className="text-sm space-y-2 text-cyan-200">
                      <li className="flex items-start"><span className="mr-3 text-cyan-400">✓</span><span>99.99% uptime garantizado</span></li>
                      <li className="flex items-start"><span className="mr-3 text-cyan-400">✓</span><span>Replicación multi-región automática</span></li>
                      <li className="flex items-start"><span className="mr-3 text-cyan-400">✓</span><span>10K+ modelos actualizados diariamente</span></li>
                      <li className="flex items-start"><span className="mr-3 text-cyan-400">✓</span><span>Cumplimiento GDPR y CCPA</span></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* ML Feature 5 */}
              <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-lg p-8 border border-white border-opacity-20 hover:bg-opacity-20 transition-all">
                <div className="w-12 h-12 bg-indigo-400 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 10.5a1.5 1.5 0 113 0v-6a1.5 1.5 0 01-3 0v6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.256 8H6z" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold mb-3">Recomendaciones Inteligentes</h4>
                <p className="text-blue-100 mb-3">
                  Sugerencias personalizadas basadas en comportamiento y preferencias
                  de carga de cada usuario.
                </p>
                <div className="bg-indigo-600 bg-opacity-30 rounded p-3 text-sm">
                  <p className="font-semibold mb-2">Inteligencia personalizada:</p>
                  <ul className="text-xs space-y-1 text-blue-100">
                    <li>• Algoritmo colaborativo con 98% satisfacción</li>
                    <li>• 50+ variables analizadas por usuario</li>
                    <li>• CTR (Click-Through Rate): 32%</li>
                    <li>• Mejora en experiencia: +67%</li>
                  </ul>
                </div>
              </div>

              {/* ML Feature 6 */}
              <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-lg p-8 border border-white border-opacity-20 hover:bg-opacity-20 transition-all">
                <div className="w-12 h-12 bg-cyan-400 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.3A4.5 4.5 0 1113.5 13H11V9.413l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13H5.5z" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold mb-3">Sincronización en la Nube</h4>
                <p className="text-blue-100 mb-3">
                  Aprendizaje distribuido que sincroniza datos con la nube para
                  mejora continua de modelos sin comprometer privacidad.
                </p>
                <div className="bg-cyan-600 bg-opacity-30 rounded p-3 text-sm">
                  <p className="font-semibold mb-2">Infraestructura en nube:</p>
                  <ul className="text-xs space-y-1 text-blue-100">
                    <li>• 99.99% uptime garantizado</li>
                    <li>• Replicación multi-región</li>
                    <li>• 10K+ modelos actualizados diariamente</li>
                    <li>• Cumplimiento GDPR y CCPA</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* ML Summary Section */}
            <div className="bg-blue-700 bg-opacity-50 rounded-lg p-8 mb-8">
              <h4 className="text-2xl font-bold mb-6 text-center">¿Por Qué Nuestro ML es Diferente?</h4>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h5 className="text-lg font-semibold mb-3 text-yellow-300">🎯 Algoritmos Propios</h5>
                  <p className="text-blue-100">
                    Desarrollados internamente durante 5+ años de investigación. No utilizamos modelos genéricos,
                    cada algoritmo está optimizado específicamente para Smart Locker.
                  </p>
                </div>
                <div>
                  <h5 className="text-lg font-semibold mb-3 text-green-300">📊 Datos Masivos</h5>
                  <p className="text-blue-100">
                    Entrenados con 50M+ eventos de uso real. Nuestro dataset es 100x más grande que 
                    competidores, garantizando mejor precisión en cualquier escenario.
                  </p>
                </div>
                <div>
                  <h5 className="text-lg font-semibold mb-3 text-pink-300">⚡ Rendimiento</h5>
                  <p className="text-blue-100">
                    Modelos optimizados para edge computing. Procesa 10M+ patrones/segundo
                    en el dispositivo sin latencia perceptible.
                  </p>
                </div>
                <div>
                  <h5 className="text-lg font-semibold mb-3 text-cyan-300">🔒 Privacidad</h5>
                  <p className="text-blue-100">
                    100% on-device processing. Los datos nunca se envían a servidores sin cifrar,
                    manteniendo control total del usuario sobre su información.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-lg text-blue-100 mb-6">
                Nuestros modelos de ML se actualizan continuamente. Cada actualización mejora
                la seguridad y eficiencia basada en el aprendizaje de millones de usuarios.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#comprar"
                  className="inline-block bg-white hover:bg-blue-50 text-blue-600 font-semibold py-3 px-8 rounded-lg transition-colors"
                >
                  🚀 Comprar Ahora - Con Tecnología ML
                </a>
                <a
                  href="#producto"
                  className="inline-block bg-blue-500 hover:bg-blue-400 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
                >
                  📚 Ver Especificaciones Técnicas
                </a>
              </div>
            </div>
          </div>
        </section>

      {/* Footer */}
      <footer id="contacto" className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Smart Locker Store</h3>
              </div>
              <p className="text-gray-400">
                Revolucionando la forma en que cargas y proteges tus
                dispositivos móviles.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contacto</h4>
              <div className="space-y-2 text-gray-400">
                <p>Email: soporte@smartlocker.com</p>
                <p>Teléfono: +1 (555) 123-4567</p>
                <p>Horario: Lun-Vie 9:00-18:00</p>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Síguenos</h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>
              &copy; 2024 Smart Locker Store. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
