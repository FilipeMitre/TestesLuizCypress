/// <reference types="cypress"/>

import { LoginPage } from './Login'

const loginPage = new LoginPage()

const emailCerto = 'filipe.mitre21@gmail.com'
const emailErrado = 'XXXXXXXXXXXXXXXXX@XXXX.XXX'

const senhaCerta = 'Ff123456'
const senhaErrada = 'XXXXXXXX'

describe('Testes Frontend Connect+', () => {
    it('Fluxo de login com sucesso', () =>{
        loginPage.acessar()
        loginPage.preencherEmail(emailCerto)
        loginPage.preencherSenha(senhaCerta)
        loginPage.submeter()
        cy.wait(5000)
    })

    it('Fluxo de login com email incorreto', () =>{
        loginPage.acessar()
        loginPage.preencherEmail(emailErrado)
        loginPage.preencherSenha(senhaCerta)
        loginPage.submeter()
        cy.wait(5000)
    })

    it('Fluxo de login com senha incorreta', () =>{
        loginPage.acessar()
        loginPage.preencherEmail(emailCerto)
        loginPage.preencherSenha(senhaErrada)
        loginPage.submeter()
        cy.wait(5000)
    })

    it('Fluxo de login com campos vazios', () =>{
        loginPage.acessar()
        loginPage.preencherEmail(' ')
        loginPage.preencherSenha(' ')
        loginPage.submeter()
        cy.wait(5000)
    })
})