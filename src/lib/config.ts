// Основные настройки магазина. Меняйте тексты и контакты здесь.
export const shop = {
  name: "Pixo Shop",
  tagline: "Фигурки, игрушки и декор, напечатанные на 3D-принтере",
  phone: "+7 (915) 799-02-02",
  email: "korotinmaksaj@gmail.com",
  telegram: "https://t.me/zerokS2012",
  telegramHandle: "@zerokS2012",
  channel: "https://t.me/zerokS_3D",
  channelHandle: "@zerokS_3D",
  city: "Ковров",
  workHours: "Ежедневно с 10:00 до 20:00",
  currency: "₽",
  freeDeliveryFrom: 2000, // бесплатная доставка от этой суммы
  deliveryPrice: 350, // стоимость доставки, если сумма меньше
};

// Оплата переводом на карту. Чтобы выключить — поставьте enabled: false.
export const payment = {
  enabled: true,
  cardNumber: "2202 2088 5707 3382",
  cardHolder: "Даниил Коротенко",
  note: "После перевода пришлите чек в Telegram — мы подтвердим заказ и отправим его.",
};

export function deliveryCost(subtotal: number) {
  if (subtotal <= 0) return 0;
  return subtotal >= shop.freeDeliveryFrom ? 0 : shop.deliveryPrice;
}
