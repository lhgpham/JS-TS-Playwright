// Dữ liệu giả lập theo dạng một API danh sách khách hàng hay trả về
const response = {
  status: 200,
  data: {
    total: 2,
    customers: [
      {
        id: 1,
        company: 'Anh Tester Co',
        isActive: true,
        contacts: [
          { name: 'An', email: 'an@example.com', isPrimary: true },
          { name: 'Bình', email: 'binh@example.com', isPrimary: false },
        ],
      },
      {
        id: 2,
        company: 'Beta Ltd',
        isActive: false,
        contacts: [],
      },
    ],
  },
};

console.log(response); //in ca object: pham long sau bi ghi gon lai thanh [Object]

for(const customer of response.data.customers ){
    console.log(`${customer.company}: ${customer.contacts.length} lien he`);
    for(const contact of customer.contacts){
        console.log(` - ${contact.name} (${contact.email})`);
    }
}
const primaryContact = customers[0].contacts.find((contact)=> contact.isPrimary);
console.log(primaryContact.email);