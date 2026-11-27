#!/bin/bash
cd "$(dirname "$0")/site"
(sleep 1; open http://localhost:8766) &
python3 -m http.server 8766
