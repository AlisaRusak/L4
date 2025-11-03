import { UrgentOrder } from './UrgentOrder.js';

console.log('=== Создание массива срочных заказов ===');
const urgentOrders = [
    new UrgentOrder(
        null,
        'Иван Петров',
        [
            { name: 'Документы', price: 2000, quantity: 1 },
            { name: 'Папка для документов', price: 500, quantity: 1 }
        ],
        0,
        'pending',
        'high',
        true
    ),

    new UrgentOrder(
        null,
        'Мария Сидорова',
        [
            { name: 'Ценные бумаги', price: 15000, quantity: 1 },
            { name: 'Конверт', price: 100, quantity: 2 }
        ],
        0,
        'confirmed',
        'critical',
        false,
        new Date(Date.now() + 3 * 60 * 60 * 1000)
    )
];

console.log('\n=== Вызов метода show() для всех заказов ===');
urgentOrders.forEach((order, index) => {
    console.log(`\n--- Заказ #${index + 1} ---`);
    order.show();
});

console.log('\n=== Демонстрация работы методов ===');
console.log('\n--- Изменение приоритета первого заказа ---');
urgentOrders[0].changePriority('critical');

console.log('\n--- Продление дедлайна второго заказа ---');
urgentOrders[1].extendDeadline(2);

console.log('\n--- Финальный вид заказов ---');
urgentOrders.forEach((order, index) => {
    console.log(`\n--- Заказ #${index + 1} (после изменений) ---`);
    order.show();
});

console.log('\n=== Программа завершена ===');