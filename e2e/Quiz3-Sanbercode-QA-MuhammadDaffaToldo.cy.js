describe('Login Feature - OrangeHRM', () => {
    it('TC-LGN-001 - Login dengan username dan password valid', () => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        cy.get('input[name="username"]').type('Admin')
        cy.get('input[name="password"]').type('admin123')
        cy.get('button[type="submit"]').click()

        cy.url().should('include', '/dashboard/index')
        cy.contains('Dashboard').should('be.visible')
    });

    it('TC-LGN-002 - Login dengan password salah', function() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        cy.get('input[name="username"]').type('Admin')
        cy.get('input[name="password"]').type('admin12345')
        cy.get('button[type="submit"]').click()

        cy.contains('Invalid credentials').should('be.visible')
    })

    it('TC-LGN-003 - Login dengan username tidak terdaftar', function() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        cy.get('input[name="username"]').type('AdminDaffa')
        cy.get('input[name="password"]').type('admin123')
        cy.get('button[type="submit"]').click()

        cy.contains('Invalid credentials').should('be.visible')
    });
    
    it('TC-LGN-004 - Login dengan username kosong dan password terisi', function() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        cy.get('input[name="password"]').type('admin123')
        cy.get('button[type="submit"]').click()

        cy.contains('Required').should('be.visible')
    })

    it('TC-LGN-005 - Login dengan username terisi dan password kosong', function() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        cy.get('input[name="username"]').type('Admin')
        cy.get('button[type="submit"]').click()

        cy.contains('Required').should('be.visible')
    })

    it('TC-LGN-006 - Login dengan username dan password kosong', function() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        cy.get('button[type="submit"]').click()

        cy.get('.oxd-input-field-error-message').should('have.length', 2).and('contain', 'Required')
    })

    it('TC-LGN-007 - Password ditampilkan sebagai karakter tersembunyi', function() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        cy.get('input[name="password"]').type('admin123')

        cy.get('input[name="password"]').should('have.attr', 'type', 'password')
    })

    it('TC-LGN-008 - Username dengan spasi di awal/akhir', function() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        cy.get('input[name="username"]').type(' Admin ')
        cy.get('input[name="password"]').type('admin123')
        cy.get('button[type="submit"]').click()

        cy.contains('Invalid credentials').should('be.visible')
    })  

    it('TC-LGN-009 - Mengakes halaman forgot password', function() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        cy.contains('Forgot your password?').click()

        cy.url().should('include', '/requestPasswordReset')
        cy.contains('Reset Password').should('be.visible')
    })

    it('TC-LGN-010 - Submit login dengan button Enter', function() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        cy.get('input[name="username"]').type('Admin')
        cy.get('input[name="password"]').type('admin123{enter}')

        cy.url().should('include', '/dashboard/index')
        cy.contains('Dashboard').should('be.visible')
    })

    it('TC-LGN-011 - Masuk ke halaman dashboard tanpa login dengan menggunakan url', function() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')

        cy.url().should('include', '/auth/login')
        cy.get('input[name="username"]').should('be.visible')
    })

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
})