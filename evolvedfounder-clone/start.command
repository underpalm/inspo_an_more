#!/bin/bash
cd "$(dirname "$0")/site"
(sleep 1; open http://localhost:8767) &
python3 -m http.server 8767
