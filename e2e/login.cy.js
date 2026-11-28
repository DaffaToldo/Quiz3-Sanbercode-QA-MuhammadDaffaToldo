describe('template spec', () => {
    it('TC-LGN-012 - Cek session login setelah logout dengan button back browser', function() {
        Cypress.on('uncaught:exception', (err, runnable) => {
        return false
      })

        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('input[name="username"]').type('Admin')
        cy.get('input[name="password"]').type('admin123')
        cy.get('button[type="submit"]').click()

        cy.url().should('include', '/dashboard/index')
        cy.contains('Dashboard').should('be.visible')

        cy.get('.oxd-userdropdown-tab').click()
        cy.contains('.oxd-userdropdown-link', 'Logout').click()

        cy.url().should('include', '/auth/login')
        cy.get('input[name="username"]').should('be.visible')

        cy.go('back')

        cy.url().should('include', '/auth/login')
        cy.get('input[name="username"]').should('be.visible')
        cy.contains('Dashboard').should('not.exist')
    })
});