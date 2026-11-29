#!/bin/bash
# bootstrap.sh - Instalación automática de Nexus-Core

echo "🚀 Iniciando bootstrap de Nexus-Core..."

# Actualizar sistema
sudo apt-get update -y && sudo apt-get upgrade -y

# Instalar dependencias base
sudo apt-get install -y python3 python3-pip git curl docker.io docker-compose

# Instalar librerías Python open-source (Búsqueda y Simulación)
pip3 install duckduckgo-search requests beautifulsoup4 numpy pandas pybullet

# Levantar Docker (para el Laboratorio)
sudo systemctl enable docker
sudo systemctl start docker

echo "✅ Nexus-Core listo. El Arsenal está operativo."
