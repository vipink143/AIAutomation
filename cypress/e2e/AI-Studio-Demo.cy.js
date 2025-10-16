

describe("cypress studio demo",()=>{

    it('Automate ecommerce website', function() {

        // Below code belongs to Login_Page
        cy.visit('http://www.rahulshettyacademy.com/client')
        cy.get('#userEmail').click();
        cy.get('#userEmail').type('vipin@ai.com');
        cy.get('#userPassword').click();
        cy.get('#userPassword').type('Vkyadav4@');
        cy.get('[name="login"]').click();

        // Below code belongs to Shopping_Page
        cy.get('#products div:nth-child(3) button.w-10').click();
        cy.get('button[routerlink="/dashboard/cart"]').click();
        cy.get('div.subtotal button.btn').click();
        cy.get('input[ngxtypeahead]').click();
        cy.get('input[ngxtypeahead]').type('india');
        cy.get('button:nth-child(3) span.ng-star-inserted').click();
        cy.get('a.ng-star-inserted').click();

        // Below code belongs to Confirmation_Page
        cy.get('#htmlData label[routerlink="/dashboard/myorders"]').click();
        cy.get('tr:nth-child(1) td:nth-child(6) button.btn').click();
        
    });


});

//below is my code, convert this in standalone code to my framework standard by reading attached page object class and test file.you can read comments in belowcode to decide how you want to breakdowncode into differenet page object files




