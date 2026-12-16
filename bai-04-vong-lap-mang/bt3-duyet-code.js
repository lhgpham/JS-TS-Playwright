const statusCodes = [200, 404, 200, 500];
let failCount = 0;
for (let i = 0; i < statusCodes.length; i++) { // sai, chạy từ index 0 nên nếu <= thì sẽ chạy quá cuối mảng -> phải sửa i < statusCodes.length
  if (statusCodes[i] !== 200) { 
    failCount++;
  }
}
console.log(`FAIL: ${failCount}`);

for (const i of statusCodes) {
  console.log(i); // const i in statusCode chỉ trả về i ở dạng string chứ không phải number nên i+1 sẽ ra cộng chuỗi => sửa thành const i of statusCode
}

const firstError = statusCodes.find(code => code >= 600);
console.log(firstError) //không kiểm undefined sau find.