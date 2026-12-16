const menu = ['  Dashboard', 'Customers ', '', ' Projects  ', 'Tasks\n'];
const new_menu = menu.map(v => v.trim());
const new_menu2 = new_menu.filter(v => v != '');
console.log(new_menu2);
for (let i= 0; i< new_menu2.length; i++){
    console.log(`${new_menu2[i]}: ${i+1}`);
}
console.log(new_menu2.includes('Projects'));