import assert from 'node:assert/strict';
import { test } from 'node:test';

import clientParser from 'html-dom-parser/lib/client/html-to-dom';
import parser from 'html-dom-parser';
import serverParser from 'html-dom-parser/lib/server/html-to-dom';

for (const [name, parse] of [
  ['default', parser],
  ['server', serverParser],
]) {
  test(`${name} parser parses HTML`, () => {
    const [p] = parse('<p>hello <b>world</b></p>');
    assert.equal(p.type, 'tag');
    assert.equal(p.name, 'p');
    assert.equal(p.children.length, 2);
    assert.equal(p.children[0].type, 'text');
    assert.equal(p.children[0].data, 'hello ');
    assert.equal(p.children[1].type, 'tag');
    assert.equal(p.children[1].name, 'b');
  });

  test(`${name} parser rejects non-string input`, () => {
    assert.throws(() => parse(1), TypeError);
  });
}

test('client parser returns an empty array for empty input', () => {
  assert.deepEqual(clientParser(''), []);
});
