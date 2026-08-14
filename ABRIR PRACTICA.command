#!/bin/bash
# Doble clic aquí para abrir la práctica de Innovación.
# Levanta un servidor local y abre el navegador. Para cerrar, cierra esta ventana negra.

cd "$(dirname "$0")" || exit 1

PUERTO=8765
# Si el puerto está ocupado, busca uno libre
while lsof -i :$PUERTO >/dev/null 2>&1; do
  PUERTO=$((PUERTO+1))
done

echo ""
echo "  ┌────────────────────────────────────────────────┐"
echo "  │  Práctica — Innovación, Cambio y Desarrollo    │"
echo "  └────────────────────────────────────────────────┘"
echo ""
echo "  Abriendo en tu navegador..."
echo "  Dirección: http://localhost:$PUERTO"
echo ""
echo "  ⚠️  NO CIERRES esta ventana mientras practicas."
echo "     Cuando termines, ciérrala o presiona Control + C."
echo ""

# Abrir el navegador un segundo después de arrancar el servidor
( sleep 1; open "http://localhost:$PUERTO/index.html" ) &

python3 -m http.server $PUERTO
