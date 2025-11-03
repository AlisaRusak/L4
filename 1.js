export class Order {
    #id;
    #customerName;
    #items;
    #totalAmount;
    #status;
    #creationDate;

    constructor(id = null, customerName = '', items = [], totalAmount = 0, status = 'pending') {
        this.#id = id || this.#generateId();
        this.#customerName = customerName;
        this.#items = Array.isArray(items) ? items : [];
        this.#totalAmount = Number(totalAmount) || 0;
        this.#status = status;
        this.#creationDate = new Date();
    }
    get id() {
        return this.#id;
    }

    get customerName() {
        return this.#customerName;
    }

    get items() {
        return [...this.#items];
    }

    get totalAmount() {
        return this.#totalAmount;
    }

    get status() {
        return this.#status;
    }

    get creationDate() {
        return new Date(this.#creationDate);
    }
    set customerName(name) {
        if (typeof name === 'string' && name.trim() !== '') {
            this.#customerName = name.trim();
        } else {
            console.error('Имя клиента должно быть непустой строкой');
        }
    }

    set items(newItems) {
        if (Array.isArray(newItems)) {
            this.#items = [...newItems];
            this.#calculateTotal();
        } else {
            console.error('Items должен быть массивом');
        }
    }

    set totalAmount(amount) {
        this.#totalAmount = Number(amount) || 0;
    }

    set status(newStatus) {
        const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
        if (validStatuses.includes(newStatus)) {
            this.#status = newStatus;
        } else {
            console.error('Неверный статус заказа');
        }
    }
    show() {
        console.log('=== Информация о заказе ===');
        console.log(`ID: ${this.#id}`);
        console.log(`Клиент: ${this.#customerName}`);
        console.log(`Товары: ${JSON.stringify(this.#items)}`);
        console.log(`Общая сумма: ${this.#totalAmount} руб.`);
        console.log(`Статус: ${this.#status}`);
        console.log(`Дата создания: ${this.#creationDate.toLocaleString()}`);
        console.log('===========================');
    }

    delete() {
        this.#id = null;
        this.#customerName = '';
        this.#items = [];
        this.#totalAmount = 0;
        this.#status = 'cancelled';
        this.#creationDate = null;

        Object.keys(this).forEach(key => {
            if (this[key] && typeof this[key] === 'function') {
                this[key] = () => console.error('Объект заказа был удален');
            }
        });

        console.log('Заказ удален');
    }

    copy() {
        return this;
    }
    #applyDiscount() {
        const discountThreshold = 5000;
        const discountRate = 0.1;

        if (this.#totalAmount > discountThreshold && this.#status === 'pending') {
            const discount = this.#totalAmount * discountRate;
            this.#totalAmount -= discount;
            console.log(`Применена скидка 10%: -${discount} руб.`);
            return true;
        }
        return false;
    }
    #calculateTotal() {
        this.#totalAmount = this.#items.reduce((total, item) => {
            return total + (item.price || 0) * (item.quantity || 1);
        }, 0);

        this.#applyDiscount();
    }
    #generateId() {
        return 'ORD_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    addItem(itemName, price, quantity = 1) {
        const newItem = {
            name: itemName,
            price: Number(price) || 0,
            quantity: Number(quantity) || 1
        };

        this.#items.push(newItem);
        this.#calculateTotal();
        console.log(`Товар "${itemName}" добавлен в заказ`);
    }

    removeItem(itemName) {
        const initialLength = this.#items.length;
        this.#items = this.#items.filter(item => item.name !== itemName);

        if (this.#items.length < initialLength) {
            this.#calculateTotal();
            console.log(`Товар "${itemName}" удален из заказа`);
        } else {
            console.log(`Товар "${itemName}" не найден в заказе`);
        }
    }
    static clone(originalOrder) {
        if (!(originalOrder instanceof Order)) {
            throw new Error('Можно клонировать только объекты класса Order');
        }

        const clonedOrder = new Order(
            originalOrder.id + '_clone',
            originalOrder.customerName,
            originalOrder.items,
            originalOrder.totalAmount,
            originalOrder.status
        );

        return clonedOrder;
    }
}