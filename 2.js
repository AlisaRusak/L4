import { Order } from './1.js';

class UrgentOrder extends Order {
    #priorityLevel;
    #expressDelivery;
    #deadline;

    constructor(id = null, customerName = '', items = [], totalAmount = 0, status = 'pending', priorityLevel = 'medium', expressDelivery = false, deadline = null) {
        super(id, customerName, items, totalAmount, status);
        this.#priorityLevel = priorityLevel;
        this.#expressDelivery = expressDelivery;
        this.#deadline = deadline ? new Date(deadline) : this.#calculateDefaultDeadline();

        this.#applyUrgentFee();
    }

    get priorityLevel() {
        return this.#priorityLevel;
    }

    get expressDelivery() {
        return this.#expressDelivery;
    }

    get deadline() {
        return new Date(this.#deadline);
    }

    set priorityLevel(level) {
        const validLevels = ['low', 'medium', 'high', 'critical'];
        if (validLevels.includes(level)) {
            this.#priorityLevel = level;
            this.#applyUrgentFee();
        } else {
            console.error('Неверный уровень приоритета');
        }
    }

    set expressDelivery(isExpress) {
        this.#expressDelivery = Boolean(isExpress);
        this.#applyUrgentFee();
    }

    set deadline(newDeadline) {
        if (newDeadline instanceof Date && newDeadline > new Date()) {
            this.#deadline = new Date(newDeadline);
        } else {
            console.error('Некорректная дата дедлайна');
        }
    }

    #applyUrgentFee() {
        super.items = super.items;

        let feeMultiplier = 1.0;

        switch (this.#priorityLevel) {
            case 'low':
                feeMultiplier = 1.1;
                break;
            case 'medium':
                feeMultiplier = 1.2;
                break;
            case 'high':
                feeMultiplier = 1.35;
                break;
            case 'critical':
                feeMultiplier = 1.5;
                break;
        }

        if (this.#expressDelivery) {
            feeMultiplier += 0.15;
        }

        const baseAmount = super.totalAmount;
        const urgentAmount = baseAmount * feeMultiplier;

        super.totalAmount = urgentAmount;
    }

    #calculateDefaultDeadline() {
        const deadline = new Date();
        switch (this.#priorityLevel) {
            case 'critical':
                deadline.setHours(deadline.getHours() + 2);
                break;
            case 'high':
                deadline.setHours(deadline.getHours() + 6);
                break;
            case 'medium':
                deadline.setDate(deadline.getDate() + 1);
                break;
            case 'low':
                deadline.setDate(deadline.getDate() + 3);
                break;
        }
        return deadline;
    }
    show() {
        console.log('=== Информация о СРОЧНОМ заказе ===');
        console.log(`ID: ${super.id}`);
        console.log(`Клиент: ${super.customerName}`);
        console.log(`Товары: ${JSON.stringify(super.items)}`);
        console.log(`Общая сумма: ${super.totalAmount} руб. (включая срочную наценку)`);
        console.log(`Статус: ${super.status}`);
        console.log(`Дата создания: ${super.creationDate.toLocaleString()}`);
        console.log(`Уровень приоритета: ${this.#priorityLevel}`);
        console.log(`Экспресс-доставка: ${this.#expressDelivery ? 'Да' : 'Нет'}`);
        console.log(`Дедлайн: ${this.#deadline.toLocaleString()}`);
        console.log(`Осталось времени: ${this.#getTimeRemaining()}`);
        console.log('==================================');
    }

    #getTimeRemaining() {
        const now = new Date();
        const diff = this.#deadline - now;

        if (diff <= 0) {
            return 'ПРОСРОЧЕНО';
        }

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        return `${hours}ч ${minutes}м`;
    }
    delete() {
        console.log('Удаление срочного заказа...');

        this.#priorityLevel = 'low';
        this.#expressDelivery = false;
        this.#deadline = new Date();

        super.delete();

        console.log('Срочный заказ полностью удален');
    }

    copy() {
        console.log('Создание ссылки на срочный заказ');
        return this;
    }
    static clone(originalUrgentOrder) {
        if (!(originalUrgentOrder instanceof UrgentOrder)) {
            throw new Error('Можно клонировать только объекты класса UrgentOrder');
        }

        console.log('Клонирование срочного заказа...');

        const clonedOrder = new UrgentOrder(
            originalUrgentOrder.id + '_urgent_clone',
            originalUrgentOrder.customerName,
            originalUrgentOrder.items,
            0,
            originalUrgentOrder.status,
            originalUrgentOrder.priorityLevel,
            originalUrgentOrder.expressDelivery,
            originalUrgentOrder.deadline
        );

        return clonedOrder;
    }
    changePriority(newPriority) {
        const oldPriority = this.#priorityLevel;
        this.priorityLevel = newPriority;
        console.log(`Приоритет изменен с "${oldPriority}" на "${newPriority}"`);
    }
    extendDeadline(hours) {
        const newDeadline = new Date(this.#deadline);
        newDeadline.setHours(newDeadline.getHours() + hours);
        this.deadline = newDeadline;
        console.log(`Дедлайн продлен на ${hours} часов`);
    }
}

export { UrgentOrder };