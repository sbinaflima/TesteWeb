const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pageObjects/HomePage');
const { ProductPage } = require('../pageObjects/ProductPage');

const produtos = [
  'Samsung galaxy s7',
  'Nokia lumia 1520'
];

for (const produto of produtos) {
  test(`Validar nome e preço do produto "${produto}" na tela do produto e no carrinho`, async ({ page }) => {
    const home = new HomePage(page);
    const product = new ProductPage(page);

    // Abrir site
    await home.open();

    // Selecionar produto
    await home.selectProductByName(produto);

    // Capturar e validar na tela do produto
    const nomeProdutoTela = await product.getProductName();
    const precoProdutoTela = await product.getProductPrice();

    console.log(`Produto na tela: ${nomeProdutoTela}, Preço na tela: ${precoProdutoTela}`);

    expect(nomeProdutoTela).toBe(produto);
    expect(Number(precoProdutoTela)).toBeGreaterThan(0);

    // Adicionar ao carrinho
    await product.addToCart();

    // Ir para o carrinho
    await page.goto('https://www.demoblaze.com/cart.html');

    const nomeCarrinho = await page.locator('.success td:nth-child(2)').first().textContent();
    const precoCarrinho = await page.locator('.success td:nth-child(3)').first().textContent();

    expect(nomeCarrinho.trim()).toBe(produto);
    expect(precoCarrinho.trim()).toBe(precoProdutoTela);

    console.log(`✅ Validação concluída com sucesso para: ${produto}`);
  });
}
