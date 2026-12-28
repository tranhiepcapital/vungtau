# Địa danh

Mỗi địa danh là một thư mục `src/sites/<id>/` với hai file; không phải sửa file nào khác.

- `plan.js`: `export default {...}`, chỉ số liệu, không import three (trang và các worker đều đọc).
  - `name`, `at: [x, z]` (gốc, mét), `r` bán kính, `up` độ cao nhãn, `look` độ cao điểm nhìn, `off: [x, y, z]` chỗ đặt máy quay so với gốc, `ride: [x, z]` chỗ đặt xe (nên ở trên đường).
  - `houses: [{ ring, h, wall, roof, rise, open }]`: mặt bằng thật (toạ độ thế giới, x z phẳng). Nhà thường nằm dưới bị bỏ, xe bị chặn (trừ khi `open`), và từ xa hiện thành khối màu `wall`/`roof`.
  - `clear: [ring]`: vùng không có nhà thường, cây ngẫu nhiên, cột đèn. `far: [{ x, z, turn, w, d, y, h, wall, roof }]`: khối thêm khi nhìn từ xa (tượng, tháp). `paved: [ring]` (đa giác lồi): nền do địa danh tự lát, cỏ và hoa không mọc xuyên qua. `reach`: tự đặt khoảng cách bắt đầu dựng; `lightReach`: khoảng cách riêng cho mức Nhẹ. `shade: false`: vật mảnh không đổ bóng ở mức Nhẹ. `by: '<id>'`: các mốc nhỏ cạnh nhau dựng chung lưới và ảnh với mốc chủ (`chunk` lớn đặt ở mốc chủ), mỗi nhóm chỉ tốn vài lệnh vẽ; trong nhóm, kính và biển bóng không đổ bóng riêng. `chunk`: cạnh ô gộp lưới (mặc định 80 m, chia theo gốc); đặt lớn hơn bề rộng địa danh thì mỗi loại chỉ còn một lưới. `by: '<id>'`: worker dựng địa danh này chung một lưới, một tấm hình với địa danh chủ (`together.js`), vẫn giữ tên, nhà và `clear` riêng; chủ nên có `chunk` lớn.
- `build.js`: `export default kit => THREE.Object3D`, chạy trong worker (không có DOM). Toạ độ tính từ `at`, y = 0 là mặt đất ở đó. Mọi mesh tạo bằng `kit.mesh(geometry, màu, { kind, cell, glow, fine })`; chữ và hoa văn bằng `kit.sign`, `kit.paint`. Dùng `kit.lamp(x, y, z, radius = 6, warm = true)` tại bóng đèn để tạo quầng sáng và vệt sáng trên đường ban đêm. Xem chú thích trong `sites-worker.js`.

Sân hay bậc thềm dựng cao hơn đất nền phải khai báo trong `plan.js` bằng `turn` và `floors: [{ x: [từ, đến], path: [[z, y], ...] }]` (tọa độ theo gốc và góc quay của địa danh), nếu không xe sẽ chui xuống dưới. Phần quay góc khác hoặc bậc chạy theo x: thêm `at: [x, z]` (tọa độ thế giới, y tính từ đất tại đó) và `turn` riêng cho mục ấy; lối đi bám sườn dốc: `over: true` (y tính từ đất ngay dưới xe) hoặc `over: 'axis'` (y tính từ đất ở đường giữa x = 0 của mục, cho bậc nằm ngang trên sườn nghiêng); nền có góc xiên: `ring` cắt bớt. Đừng đặt `wall` chắn ngang cổng đang mở. Xem `floors.js` và mẫu ở `phodason`.

Bảng hiệu của chuỗi lớn dùng logo thật: ghi tên tệp trong `public/logo` vào `export const logos = [...]` của `build.js`, rồi vẽ bằng `logoBoard` hoặc `logoCell` của `logo.js` (thiếu tệp thì tự viết chữ).

Xem thử: `?site=<id>`, thêm `&ride=1` để lái xe ở đó. Đầu `build.js` ghi nguồn ảnh, điều gì thấy trong ảnh và điều gì là đoán.

Cây và bụi trong bồn dùng chung mẫu và mức chi tiết của cây đường phố. Khai báo trong `plan.js` bằng `garden: [[x, z, scale, y, model, lift]]`. Tọa độ theo gốc và góc `turn` của địa danh. Để `y` là `null` nếu trồng trên mặt đất tại gốc cây, hoặc ghi cao độ tương đối so với nền địa danh nếu trồng trên sân thượng. Mặc định dùng bụi `bui`, độ nâng `lift` bằng 0. Với thân cây cần chặn xe, đặt thêm `post` ở cùng vị trí trong `build.js`.
