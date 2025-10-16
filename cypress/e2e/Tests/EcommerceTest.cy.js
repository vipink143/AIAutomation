
import LoginPage from '../PageObjects/PageActions/LoginPage';
import ShoppingPage from '../PageObjects/PageActions/ShoppingPage';
import ConfirmationPage from '../PageObjects/PageActions/ConfirmationPage';

describe('Ecommerce Workflow', () => {
    it('should complete the ecommerce workflow', () => {
        // Login
        LoginPage.login();

        // Shopping
        ShoppingPage.completeShopping('india');

        // Confirmation
        ConfirmationPage.confirmOrder();
    });
});