class ShoppingPage {
    addProductToCart() {
        cy.get('#products div:nth-child(3) button.w-10').click();
    }

    goToCart() {
        cy.get('button[routerlink="/dashboard/cart"]').click();
    }

    proceedToCheckout() {
        cy.get('div.subtotal button.btn').click();
    }

    enterCountry(country) {
        cy.get('input[ngxtypeahead]').click();
        cy.get('input[ngxtypeahead]').type(country);
    }

    selectCountry() {
        cy.get('button:nth-child(3) span.ng-star-inserted').click();
    }

    placeOrder() {
        cy.get('a.ng-star-inserted').click();
    }

    completeShopping(country) {
        this.addProductToCart();
        this.goToCart();
        this.proceedToCheckout();
        this.enterCountry(country);
        this.selectCountry();
        this.placeOrder();
    }
}

export default new ShoppingPage();