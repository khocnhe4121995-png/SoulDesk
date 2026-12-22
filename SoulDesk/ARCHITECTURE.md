# Kiến trúc hiện tại

Trình duyệt trên máy cá nhân gọi HTTP tại 127.0.0.1:18770. src/server.js kiểm tra Host, Origin và kiểu nội dung khi ghi. src/store.js kiểm tra dữ liệu và thực hiện giao dịch SQLite. src/index.html hiển thị giá trị người dùng bằng textContent.

GET /roster liệt kê bản ghi. POST /roster nhận mảng JSON. GET /status báo nguồn nhập thủ công và danh sách quyền kết nối rỗng.

Chỉ đưa ứng dụng lên Cloud sau khi có kiểm soát truy cập và sao lưu.
