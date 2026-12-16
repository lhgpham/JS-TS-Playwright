// Chuỗi JSON, ví dụ nội dung một file .json hoặc dữ liệu API trả về
// Tạo biến jsonText chứa một CHUỖI (string), bọc ngoài bằng dấu nháy đơn '...'
// Bên trong chuỗi là văn bản viết theo định dạng JSON (key và giá trị chuỗi đều trong nháy kép "...")
const jsonText = '{"email":"admin@example.com","role":"admin","isActive":true}';

// jsonText chỉ là chuỗi ký tự, không phải object, nên không có thuộc tính role
// → kết quả in ra: undefined
console.log(jsonText.role); // chuỗi thì không có thuộc tính role

// JSON.parse() đọc chuỗi JSON và chuyển nó thành object JavaScript
// Kết quả lưu vào biến user
const user = JSON.parse(jsonText);

// typeof cho biết kiểu dữ liệu của biến → in ra: object
console.log(typeof user);

// Giờ user là object nên lấy được thuộc tính role bằng dấu chấm → in ra: admin
console.log(user.role);

// In ra toàn bộ object → { email: 'admin@example.com', role: 'admin', isActive: true }
console.log(user);




//========================================================================

// ===== Đọc file JSON rồi parse thành object =====

// Nạp module 'fs' (File System) có sẵn trong Node.js
// fs dùng để làm việc với file: đọc, ghi, xóa file...
const fs = require('fs');

// Nạp module 'path' có sẵn trong Node.js
// path dùng để ghép và xử lý đường dẫn file/thư mục cho đúng trên mọi hệ điều hành
// (macOS dùng dấu /, Windows dùng dấu \ → path tự lo phần này)
const path = require('path');

// __dirname là biến có sẵn trong Node, chứa đường dẫn thư mục của file .js đang chạy
// (ở đây là .../JS-TS Playwright/bai-05-object-json)
// path.join() ghép thư mục đó với tên file → ra đường dẫn đầy đủ tới file JSON
// Nhờ vậy chạy lệnh node từ thư mục nào cũng tìm đúng file
const filePath = path.join(__dirname, '07-vi-du-JSON.json');

// fs.readFileSync() đọc toàn bộ nội dung file (Sync = đọc xong mới chạy tiếp dòng dưới)
// Tham số 'utf8' báo Node đọc file thành CHUỖI chữ (nếu bỏ đi sẽ nhận về Buffer, dạng dữ liệu nhị phân)
const fileText = fs.readFileSync(filePath, 'utf8');

// Kiểm tra kiểu dữ liệu: nội dung file đọc ra vẫn chỉ là chuỗi → in ra: string
console.log(typeof fileText); // string

// JSON.parse() chuyển chuỗi JSON thành object JavaScript, lưu vào biến data
const data = JSON.parse(fileText);

// Kiểm tra lại kiểu dữ liệu: giờ đã là object → in ra: object
console.log(typeof data); // object

// Lấy giá trị của key "total" trong object → in ra: 2
console.log(data.total);                        // 2

// data.customers là một mảng (array)
// [0] lấy phần tử đầu tiên (mảng đếm từ 0), rồi .company lấy tên công ty → in ra: Anh Tester Co
console.log(data.customers[0].company);         // Anh Tester Co

// Đi sâu nhiều tầng: khách hàng đầu tiên → mảng contacts → liên hệ thứ 2 ([1]) → name
// → in ra: Bình
console.log(data.customers[0].contacts[1].name); // Bình

// Khách hàng thứ 2 ([1]) có contacts là mảng rỗng []
// .length cho biết mảng có bao nhiêu phần tử → in ra: 0
console.log(data.customers[1].contacts.length);  // 0
