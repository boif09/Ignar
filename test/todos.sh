#!/bin/bash
# Compone los 12 niveles difíciles: nivel, D total, ventana mínima (ms), tramos. Uso: bash test/todos.sh <segundos> <semilla>
export S=$1 Q=$2; printf '%s\n' "1 .8 100 8" "2 1.2 92 9" "3 1.6 83 9" "4 2 75 9" "5 2.4 75 9" "6 2.8 67 8" "7 3.2 67 10" "8 3.6 60 9" "9 4 58 9" "10 4.4 58 8" "11 4.8 50 9" "12 5.4 50 9" | xargs -P 6 -L1 bash -c 'timeout $((S+45)) node test/compose.js $0 $1 $2 $3 $S $Q 2>&1 | cut -c1-400'
