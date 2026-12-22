# Soul Desk 0.1.0

Ứng dụng web độc lập để quản lý danh sách nhân vật Ghost Soul M VTC do người dùng nhập. Mục tiêu dài hạn là quản lý trên điện thoại qua máy chủ riêng. Dự án chỉ phục vụ cho việc học tập nghiêm túc. Nghiêm cấm các hành vi sử dụng vào việc cá độ, betting, trade future chứng khoán.

## Chạy thử

Dùng Node.js 24. Mở terminal ở thư mục chứa package.json.

```sh
node --test
node src/server.js
```

Truy cập http://127.0.0.1:18770 từ cùng máy. Dừng bằng Ctrl+C. Không có phụ thuộc npm bên ngoài. SQLite lưu ở data/roster.sqlite. Khi sao lưu, dừng ứng dụng trước rồi sao chép tệp này.

## Dữ liệu

Thêm từng nhân vật, tìm theo tên, đội hoặc máy chủ, nhập và xuất JSON. Ví dụ một tệp nhập:

```json
[{"name":"Ví dụ","server":"S1","team":"Đội A","level":10}]
```

Có thể nhập danh sách accounts từ bản sao V2/V3. Chỉ lấy name hoặc n, server, team và level. Không nhập mật khẩu hoặc thông tin xác thực. Tên trùng trong cùng máy chủ làm hủy cả lần nhập. Mỗi lần gửi giới hạn 2 triệu ký tự.

## Phạm vi

Đây là bản khởi tạo mới. Không có mã V3, dữ liệu game trực tiếp, điều khiển nhân vật, đăng nhập người dùng hoặc triển khai Cloud. Trạng thái /status hiện là UNCONFIGURED.

Đọc ROADMAP.md để xem mục tiêu, CLAUDE.md để làm việc trong repo và SECURITY.md trước khi thay đổi phạm vi truy cập.
