//arrow function, than co {} thi PHAI viet RETURN
const tinhTong = (a,b) => {
    return a+b;
};
console.log(tinhTong(2,8));

const createUser = (role) => ({role: role, email: 'helen@castalk.com'});
console.log(createUser('admin'));