#!/usr/bin/env node

/**
 * Simple React Router Dev Server Starter
 * Este script inicia el servidor de desarrollo de manera confiable
 */

const path = require('path');
const { spawn } = require('child_process');

const projectRoot = __dirname;
const cliPath = path.join(projectRoot, 'node_modules', '@react-router', 'dev', 'dist', 'cli', 'index.js');

console.log('🚀 Iniciando servidor React Router...');
console.log(`📁 Directorio: ${projectRoot}`);
console.log(`📍 CLI: ${cliPath}`);

// Establecer variables de entorno
process.env.NODE_ENV = 'development';
process.env.HOST = '0.0.0.0';
process.env.PORT = '4000';

// Iniciar el servidor
const server = spawn('node', [cliPath], {
  cwd: projectRoot,
  stdio: 'inherit',
  env: process.env
});

server.on('error', (err) => {
  console.error('❌ Error al iniciar servidor:', err);
  process.exit(1);
});

server.on('exit', (code) => {
  console.log(`\n✓ Servidor detenido (código: ${code})`);
  process.exit(code);
});

// Manejar señales
process.on('SIGINT', () => {
  console.log('\n⏹ Deteniendo servidor...');
  server.kill();
});

process.on('SIGTERM', () => {
  console.log('\n⏹ Servidor terminado');
  server.kill();
});

console.log('✓ Servidor iniciado. Presiona Ctrl+C para detener\n');
