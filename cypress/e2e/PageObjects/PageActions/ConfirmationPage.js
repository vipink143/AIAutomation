class ConfirmationPage {
    goToMyOrders() {
        cy.get('#htmlData label[routerlink="/dashboard/myorders"]').click();
    }

    viewOrderDetails() {
        cy.get('tr:nth-child(1) td:nth-child(6) button.btn').click();
    }

    confirmOrder() {
        this.goToMyOrders();
        this.viewOrderDetails();
    }
}

export default new ConfirmationPage();


