const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

function load(file, imports = {}) {
  const exports = {};
  const source = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  vm.runInNewContext(outputText, {
    exports, Date, Intl, console, setTimeout,
    require(name) {
      if (!(name in imports)) throw new Error(`Unexpected dependency: ${name}`);
      return imports[name];
    },
  });
  return exports;
}

const pricing = load('internal/warranty-pricing.ts');
const rotation = load('src/lib/featuredRotation.ts');
const pools = rotation.FEATURED_MAKES.map(make =>
  Array.from({ length: 24 }, (_, i) => `${make}-${i}`));
const selected = (date, candidates = pools) =>
  Array.from(rotation.selectDailyFeatured(candidates, new Date(date)));

test('warranty quote requires known mileage strictly below 140,000 km', () => {
  for (const km of [0, 139999]) assert.equal(pricing.getProtectPlusQuote(11000, km), 350);
  for (const km of [140000, 140001, null, undefined, NaN, Infinity, -1]) {
    assert.equal(pricing.getProtectPlusQuote(11000, km), null);
  }
  for (const price of [null, 0, -1, NaN, Infinity]) {
    assert.equal(pricing.getProtectPlusQuote(price, 50000), null);
  }
});

test('warranty price bands retain approved amounts and boundary behavior', () => {
  for (const [value, expected] of [
    [9999, 300], [10000, 350], [15000, 450], [20000, 550],
    [25000, 650], [30000, 750], [35000, 850], [40000, 950],
    [50000, 2000], [60000, 2500], [70000, 2500], [70001, 3000],
  ]) assert.equal(pricing.getProtectPlusQuote(value, 50000), expected);
});

test('featured cars stay stable through the day and rotate at Budapest midnight', () => {
  assert.deepEqual(selected('2026-12-09T00:01:00Z'), selected('2026-12-09T22:59:00Z'));
  assert.notDeepEqual(selected('2026-12-09T22:59:00Z'), selected('2026-12-09T23:00:00Z'));
  assert.deepEqual(selected('2026-10-25T00:30:00Z'), selected('2026-10-25T01:30:00Z'));
  const cycle = Array.from({ length: 24 }, (_, day) =>
    selected(new Date(Date.UTC(2026, 11, 9 + day)).toISOString())[0]);
  assert.equal(new Set(cycle).size, 24);
  assert.deepEqual(Array.from(rotation.selectDailyFeatured([[], ['only']])), ['only']);
});

test('newest-first inventory additions do not cancel daily rotation', () => {
  const today = selected('2026-12-09T12:00:00Z');
  const updated = pools.map((pool, i) => [`new-car-${i}`, ...pool].slice(0, 24));
  const tomorrow = selected('2026-12-10T12:00:00Z', updated);
  today.forEach((car, i) => assert.notEqual(tomorrow[i], car));
});

test('detail API quotes on displayed price without altering the stored car price', async () => {
  let car;
  let settingsReads = 0;
  const supabase = {
    from(table) {
      return {
        select() { return this; }, eq() { return this; },
        async maybeSingle() {
          if (table === 'app_settings') {
            settingsReads++;
            return { data: { ship_price_eur: 1300 } };
          }
          return { data: car, error: null };
        },
      };
    },
  };
  const api = load('src/app/api/cars/[id]/detail/route.ts', {
    'next/server': { NextResponse: { json: (body, options) => ({ body, options }) } },
    '../../../../../lib/supabaseServer': { getServerSupabase: () => supabase },
    '../../../../../../internal/warranty-pricing': pricing,
  });
  for (const [mileage, expected] of [[139999, 350], [140000, null], [null, null]]) {
    car = { source_id: 'test-car', price_eur: 9500, mileage_km: mileage };
    const result = await api.GET({}, { params: Promise.resolve({ id: 'test-car' }) });
    assert.equal(result.body.car.protect_plus_price_eur, expected);
    assert.equal(result.body.car.price_eur, 9500);
    assert.equal(result.body.car.source_id, 'test-car');
  }
  assert.equal(settingsReads, 1);
});
