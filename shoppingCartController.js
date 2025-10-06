class ShoppingCartController
{
    constructor()
    {
        this.carts = new Map();
    }
    addItem(cartId, itemName, price, quantity)
    {
        const cart = this.getOrCreateCart(cartId);
        const itemKey = `${itemName}_${price}`;
        
        if (cart.has(itemKey))
        {
            const existingItem = cart.get(itemKey);
            existingItem.quantity += quantity;
        }
        else
        {
            cart.set(itemKey,
            {
                name: itemName
                ,price: price
                ,quantity: quantity
            });
        }
        
        const total = this.calculateTotal(cart);
        console.log(`Cart ${cartId} total: ${total}`);
        return `Item added. Total: ${total.toFixed(2)}`;
    }
    getTotal(cartId)
    {
        if (!this.carts.has(cartId))
        {
            return "Cart not found";
        }
        
        const cart = this.carts.get(cartId);
        const total = this.calculateTotal(cart);
        
        return `Total: ${total.toFixed(2)}`;
    }
    getOrCreateCart(cartId)
    {
        if (!this.carts.has(cartId))
        {
            this.carts.set(cartId, new Map());
        }
        return this.carts.get(cartId);
    }
    calculateTotal(cart)
    {
        let total = 0;
        for (const item of cart.values())
        {
            total += item.price * item.quantity;
        }
        return total;
    }
}
// for testing
/* const controller = new ShoppingCartController();

console.log(controller.addItem("cart1", "Apple", 1.50, 2));
console.log(controller.addItem("cart1", "Banana", 0.75, 3));
console.log(controller.addItem("cart1", "Apple", 1.50, 1));

console.log(controller.getTotal("cart1"));
console.log(controller.getTotal("nonexistent")); */