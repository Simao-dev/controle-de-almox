// ==========================================
// CONFIGURAÇÕES INICIAIS DA PÁGINA
// ==========================================

function doGet() {
  return HtmlService.createTemplateFromFile('Login')
      .evaluate()
      .setTitle('Sistema Multi-Nível')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// ==========================================
// FUNÇÃO PARA PERMITIR IMPORTAÇÃO DE CSS/JS
// ==========================================

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// ==========================================
// LÓGICA DE AUTENTICAÇÃO E BANCO DE DADOS
// ==========================================

function autenticarUsuario(matricula, senha) {
  const ss = SpreadsheetApp.openById("13UyhcdumIUdPIxDUzzDQFO_H0TgyCNJo-lHvubW5NII");
  const sheet = ss.getSheetByName("Usuarios"); 
  
  if (!sheet) {
    throw new Error("Aba 'Usuarios' não encontrada.");
  }
  
  const dados = sheet.getDataRange().getValues();
  
  for (let i = 1; i < dados.length; i++) {
    if (dados[i][0].toString().trim() == matricula.toString().trim() && 
        dados[i][1].toString().trim() == senha.toString().trim()) {
      
      // Retorna o nível de acesso (admin, supervisor ou cliente)
      return dados[i][2].toString().toLowerCase().trim(); 
    }
  }
  return null; // Falha no login
}

function carregarPaginaSistema() {
  return HtmlService.createHtmlOutputFromFile('Sistema').getContent();
}