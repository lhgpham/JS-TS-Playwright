
console.log(1 + 2 + '3'); // 33 cộng từ trái sang, 1+2 =3 , 3 là số cộng với chuỗi 3 sẽ thành chuỗi 33
console.log('1' + 2 + 3); // nối chuỗi '12'+ 3=> nối chuỗi '123'
console.log('5' * '2') //cả 2 đều là string-> JS tự đổi chuỗi '5' và chuỗi '2' thành number rồi nhân như số bình thuờng
console.log('a' === 'A'); //false (chuỗi js phân biệt hoa thường -> 'a và 'A' khác nhau
console.log('Login' !== 'login') //true (chuỗi js phân biệt hoa thường)
console.log(0.1 + 0.2 === 0.3); //false: 0.1+0.2 = 0.300000000000000000 -> khác với 0.3 
console.log('a-b-c'.replace('-', ''))//ab-c : chỉ thay lần đầu xuất hiện của kí tự '-' 
console.log('Remember me'.split(' ').length) //cắt chuỗi tại mỗi dấu cách, trả về 1 mảng ['Remember', '',e] => .length đếm số phần tử trong mảng
console.log(typeof Number('abc'));//Number('abc) cố đổi 'abc' sang number nhưng không được-> return NaN -> NaN thuộc kiểu number 
console.log(true && false || true)//true: && tính trước ||: true & false-> false; false || true = true
