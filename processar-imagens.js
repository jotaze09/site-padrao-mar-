import fs from 'fs';
import path from 'path';
import { JSDOM } from 'jsdom';
import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Conectar ao SQLite
const db = new sqlite3.Database('./mare.db');

// Criar tabela
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS loja_assets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loja_id INTEGER,
      tipo TEXT,
      nome_arquivo TEXT,
      caminho_storage TEXT,
      url_publica TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

async function processarHTML() {
  const htmlPath = path.join(__dirname, 'dist', 'index.html');
  const outputPath = path.join(__dirname, 'dist', 'index-com-imagens.html');
  
  console.log('Lendo HTML...');
  let html = fs.readFileSync(htmlPath, 'utf-8');
  
  // Encontrar todos os caminhos de imagem no código JavaScript
  const imagePattern = /"\/images\/([^"]+)"/g;
  const matches = [...html.matchAll(imagePattern)];
  
  console.log(`Encontradas ${matches.length} referências de imagens`);
  
  for (const match of matches) {
    const fileName = match[1];
    const fullPath = `/images/${fileName}`;
    const localPath = path.join(__dirname, 'public', 'images', fileName);
    
    console.log(`Processando: ${fileName}`);
    
    if (fs.existsSync(localPath)) {
      const imageBuffer = fs.readFileSync(localPath);
      const base64 = imageBuffer.toString('base64');
      const dataUrl = `data:image/jpeg;base64,${base64}`;
      
      // Salvar no SQLite
      db.run(
        'INSERT INTO loja_assets (loja_id, tipo, nome_arquivo, caminho_storage, url_publica) VALUES (?, ?, ?, ?, ?)',
        [1, 'imagem', fileName, localPath, dataUrl],
        function(err) {
          if (err) console.error('Erro ao salvar no SQLite:', err);
        }
      );
      
      // Substituir todas as ocorrências no HTML
      html = html.replaceAll(`"/images/${fileName}"`, `"${dataUrl}"`);
      console.log(`✓ ${fileName} convertida para base64`);
    } else {
      console.log(`✗ Arquivo não encontrado: ${localPath}`);
    }
  }
  
  // Salvar HTML atualizado
  fs.writeFileSync(outputPath, html);
  
  console.log(`\nHTML processado salvo em: ${outputPath}`);
  console.log('Tamanho original:', fs.readFileSync(htmlPath, 'utf-8').length, 'caracteres');
  console.log('Tamanho final:', html.length, 'caracteres');
  
  // Fechar conexão
  db.close();
}

processarHTML().catch(console.error);
