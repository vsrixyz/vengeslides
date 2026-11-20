import assert from 'node:assert/strict';
import test from 'node:test';
import {deckConfig} from '../lib/render.js';

test('reads front matter and markdown', () => {
  const deck = deckConfig(`---
# comment
title: "A: deck"
accent: '#12467A'
theme: dark # trailing comment
charts: ["echarts"]
page-numbering: true
order: 3
---

# Hello
`);
  assert.equal(deck.title, 'A: deck');
  assert.equal(deck.accent, '#12467A');
  assert.equal(deck.theme, 'dark');
  assert.deepEqual([...deck.charts], ['echarts']);
  assert.deepEqual({...deck.reveal}, {slideNumber: 'c'});
  assert.equal(deck.markdown, '# Hello');
});

test('blank values use defaults; unquoted # is a comment', () => {
  const deck = deckConfig('---\ntitle: x\naccent: #fff\ntheme:\n---\nbody');
  assert.equal(deck.accent, null);
  assert.equal(deck.theme, null);
  assert.deepEqual([...deck.charts], []);
});

test('no front matter', () => {
  assert.equal(deckConfig('# Just slides').markdown, '# Just slides');
  assert.equal(deckConfig('---\n---\n# Empty').markdown, '# Empty');
});

test('a CSV link adds chartjs', () => {
  const deck = deckConfig('---\ntitle: x\n---\n![a](data.csv "bar")');
  assert.deepEqual([...deck.charts], ['chartjs']);
});

test('unsupported YAML is an error, not a guess', () => {
  assert.throws(() => deckConfig('---\ntitle:\n  nested: 1\n---\n'), /line 3/);
  assert.throws(() => deckConfig('---\ncharts: [d3]\n---\n'), /unknown library/);
  assert.throws(() => deckConfig('---\npage-numbering: yes\n---\n'), /true or false/);
  assert.throws(() => deckConfig('---\npage-numbering: yes\n---\n'), /page-numbering: expected true or false/);
  assert.throws(() => deckConfig('---\naccent: "red;}"\n---\n'), /not a colour/);
  assert.throws(() => deckConfig('---\ntransition: spin\n---\n'), /transition: use none, fade/);
  assert.throws(() => deckConfig('---\nauto-advance: soon\n---\n'), /number of seconds/);
});

test('deck options become Reveal options, defaults left out', () => {
  const deck = deckConfig(`---
transition: zoom
transition-speed: normal
arrows: true
progress-bar: true
loop: true
auto-advance: 8
scroll: true
---
x`);
  assert.deepEqual({...deck.reveal}, {
    transition: 'zoom', transitionSpeed: 'default', controls: true, progress: true,
    loop: true, view: 'scroll', autoSlide: 8000
  });
  const plain = deckConfig('---\ntransition: fade\ntransition-speed: fast\nloop: false\nauto-advance: 0\n---\nx');
  assert.deepEqual({...plain.reveal}, {});
});
