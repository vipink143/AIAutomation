class LoginPage {
    visitLoginPage() {
        cy.visit(Cypress.env('url'));
    }

    enterEmail(email) {
        cy.get('#userEmail').click();
        cy.get('#userEmail').type(email);
    }

    enterPassword(password) {
        cy.get('#userPassword').click();
        cy.get('#userPassword').type(password);
    }

    clickLogin() {
        cy.get('[name="login"]').click();
    }

    login() {
        // Fetch email and password from the fixture file
        cy.fixture('loginUserData').then((data) => {
            this.visitLoginPage();
            this.enterEmail(data.email);
            this.enterPassword(data.password);
            this.clickLogin();
        });
    }
}

export default new LoginPage();