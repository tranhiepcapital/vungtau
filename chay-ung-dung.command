#!/bin/bash
cd "$(dirname "$0")"
PORT=4173
echo "Đang mở Bản đồ 3D Vũng Tàu tại http://localhost:$PORT ..."
(sleep 1 && open "http://localhost:$PORT") &
python3 -m http.server "$PORT" --directory dist
