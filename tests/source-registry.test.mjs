import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const projectRoot = path.resolve('.');

test('catálogo da Sala registra as fontes atualmente carregadas para vigilância', () => {
  const catalogPath = path.join(projectRoot, 'public/data/fontes.json');
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  const byId = new Map(catalog.fontes.map(source => [source.id, source]));
  const infoDengue = byId.get('infodengue');
  const sivep = byId.get('sivep-gripe');

  assert.ok(infoDengue, 'InfoDengue deve constar no catálogo');
  assert.ok(sivep, 'SIVEP-Gripe deve constar no catálogo');
  assert.strictEqual(infoDengue.status, 'carregada');
  assert.strictEqual(sivep.status, 'carregada');
  assert.match(infoDengue.url, /^https:\/\/info\.dengue\.mat\.br\//);
  assert.match(sivep.url, /^https:\/\/dadosabertos\.saude\.gov\.br\//);
  assert.ok(infoDengue.recortes_previstos.some(item => /dengue.*chikungunya.*zika/i.test(item)));
  assert.ok(sivep.recortes_previstos.some(item => /município de residência/i.test(item)));
  assert.strictEqual(byId.get('sinan').status, 'planejada', 'extrações diretas do SINAN permanecem planejadas');
  assert.strictEqual(new Set(catalog.fontes.map(source => source.id)).size, catalog.fontes.length);
});
