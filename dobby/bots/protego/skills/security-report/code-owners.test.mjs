import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CodeOwners } from './code-owners.mjs';

const matchCases = [
  { pattern: '*', path: 'apps/web/package.json', matches: true },
  { pattern: '*', path: '', matches: true },
  { pattern: '/docs/', path: 'docs/guide/package.json', matches: true },
  { pattern: '/docs/', path: 'apps/docs/package.json', matches: false },
  { pattern: 'docs/', path: 'apps/docs/package.json', matches: true },
  { pattern: '/docs/*', path: 'docs/package.json', matches: true },
  { pattern: '/docs/*', path: 'docs/guide/package.json', matches: false },
  { pattern: 'docs/*', path: 'docs/package.json', matches: true },
  { pattern: 'docs/guide', path: 'docs/guide/package.json', matches: true },
  { pattern: 'docs/guide', path: 'apps/docs/guide/package.json', matches: false },
  { pattern: '/modelers/*/packages/operations/', path: 'modelers/maps/packages/operations/package.json', matches: true },
  { pattern: '/modelers/*/packages/operations/', path: 'modelers/maps/beta/packages/operations/package.json', matches: false },
  { pattern: '**/package.json', path: 'package.json', matches: true },
  { pattern: '**/package.json', path: 'apps/web/package.json', matches: true },
  { pattern: '/apps/**/package.json', path: 'apps/package.json', matches: true },
  { pattern: '/apps/**/package.json', path: 'apps/web/client/package.json', matches: true },
  { pattern: '/apps/**', path: 'apps/web/package.json', matches: true },
  { pattern: 'api', path: 'services/api/package.json', matches: true },
  { pattern: 'api', path: 'api-client/package.json', matches: false },
  { pattern: '*.json', path: 'apps/web/package.json', matches: true },
  { pattern: '/package.json', path: 'packagexjson', matches: false },
  { pattern: '/package.json', path: 'apps/package.json', matches: false },
];

for (const { pattern, path, matches } of matchCases) {
  test(`${pattern} ${matches ? 'matches' : 'does not match'} "${path}"`, () => {
    const owners = new CodeOwners(`${pattern} @owner`).ownersOf(path);
    assert.deepEqual(owners, new Set(matches ? ['@owner'] : []));
  });
}

test('the last matching line wins', () => {
  const codeOwners = new CodeOwners('* @first\n/docs/ @second @third');
  assert.deepEqual(codeOwners.ownersOf('docs/package.json'), new Set(['@second', '@third']));
  assert.deepEqual(codeOwners.ownersOf('package.json'), new Set(['@first']));
});

test('a line without owners removes the owner', () => {
  assert.deepEqual(new CodeOwners('* @first\n/docs/').ownersOf('docs/package.json'), new Set());
});

test('comments, blank lines and the case of a handle do not matter', () => {
  const codeOwners = new CodeOwners('# owners\n\n* @First # everything\r\n');
  assert.deepEqual(codeOwners.ownersOf('package.json'), new Set(['@first']));
});
