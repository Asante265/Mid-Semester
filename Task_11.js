let obj ={
    order_id: 'ORD-2025-00456',
    customer:{
        customer_id: 'CUST-1001',
        name:'Joe Doe',
        email: 'joedode@gmail.com'
    },
    address:{
        street: '45 Independence Drive',
        city:'Lilongwe',
        country: 'Malawi',
        Pestal_code: 265
    },
    items:[
        {
            productId: 'P-001',
            name: 'Wireless mouse',
            quantity: 2,
            price: 7500
        },
        {
           productId: 'P-002',
            name: 'Mechanical Keyboard',
            quantity: 1,
            price: 25500
        }
    ],
    payment:{
        method: 'Mobile money',
        phone: '0999123456',
        transactionId: 'TXN-900123',
        success: true
    }, 
    delivery:{
        method: 'courier',
        status: 'In Transit',
        estimatedDelivery: '2025-08-10'
    },
    discountCodes: ["NEWUSER10", "FREESHIP"],
    orderTotal: 40500, 
    createdAt: '2025-08-04T14:25:00z',
    updatedAt: '2025-08-05T09:00:00z'
}


class obj2 {
    constructor(){
    order_id= 'ORD-2025-00456',
    customer= {
        customer_id: 'CUST-1001',
        name:'Joe Doe',
        email: 'joedode@gmail.com'
    },
    address={
        street: '45 Independence Drive',
        city:'Lilongwe',
        country: 'Malawi',
        Pestal_code: 265
    },
    items= [
        {
            productId: 'P-001',
            name: 'Wireless mouse',
            quantity: 2,
            price: 7500
        },
        {
           productId: 'P-002',
            name: 'Mechanical Keyboard',
            quantity: 1,
            price: 25500
        }
    ],
    payment={
        method: 'Mobile money',
        phone: '0999123456',
        transactionId: 'TXN-900123',
        success: true
    }, 
    delivery={
        method: 'courier',
        status: 'In Transit',
        estimatedDelivery: '2025-08-10'
    },
    discountCodes= ["NEWUSER10", "FREESHIP"],
    orderTotal= 40500, 
    createdAt= '2025-08-04T14:25:00z',
    updatedAt= '2025-08-05T09:00:00z' 
    }
}

let object = new Object(
    order_id= 'ORD-2025-00456',
    customer= {
        customer_id: 'CUST-1001',
        name:'Joe Doe',
        email: 'joedode@gmail.com'
    },
    address={
        street: '45 Independence Drive',
        city:'Lilongwe',
        country: 'Malawi',
        Pestal_code: 265
    },
    items= [
        {
            productId: 'P-001',
            name: 'Wireless mouse',
            quantity: 2,
            price: 7500
        },
        {
           productId: 'P-002',
            name: 'Mechanical Keyboard',
            quantity: 1,
            price: 25500
        }
    ],
    payment={
        method: 'Mobile money',
        phone: '0999123456',
        transactionId: 'TXN-900123',
        success: true
    }, 
    delivery={
        method: 'courier',
        status: 'In Transit',
        estimatedDelivery: '2025-08-10'
    },
    discountCodes= ["NEWUSER10", "FREESHIP"],
    orderTotal= 40500, 
    createdAt= '2025-08-04T14:25:00z',
    updatedAt= '2025-08-05T09:00:00z' 
        
)

obj.items.productId = 'P-003';
obj.items.name = 'Lenovo thinkpad x360';
obj.items.quantity = 2;
obj.items.price = 1000000;

obj.payment.transactionId = "TXN-61234"
console.log(obj.payment.transactionId);

obj.orderTotal = 38000;
console.log(obj.orderTotal);