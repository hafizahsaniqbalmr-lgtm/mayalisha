import test from 'node:test';
import assert from 'node:assert/strict';
import { money, buildWhatsAppOrderMessage, parseImageList, csvCell } from '../src/utils/format.js';

test('money formats values as Pakistani rupees',()=>{
  assert.match(money(1250),/^Rs\.\s/);
  assert.match(money(0),/^Rs\.\s/);
});

test('WhatsApp order message includes product variants, quantities and line totals',()=>{
  const message=buildWhatsAppOrderMessage({
    items:[{name:'Classic Shirt',variant:'Large',qty:2,price:1500}],
    total:3000,
    customer:{name:'Ayesha',phone:'03001234567',city:'Karachi',address:'Korangi',notes:'Call before delivery'}
  });
  assert.match(message,/Classic Shirt \(Large\) x 2/);
  assert.match(message,/Total: Rs\./);
  assert.match(message,/Ayesha/);
  assert.match(message,/Korangi/);
  assert.match(message,/Call before delivery/);
  assert.match(message,/confirm availability and delivery charges/i);
});

test('WhatsApp order message can be built without customer details',()=>{
  const message=buildWhatsAppOrderMessage({
    items:[{name:'Everyday Tote',qty:1,price:900}],
    total:900
  });
  assert.match(message,/Everyday Tote x 1/);
  assert.doesNotMatch(message,/Customer details:/);
});

test('image list parser preserves base64 data URLs containing commas',()=>{
  const dataUrl='data:image/jpeg;base64,QUJDREVGRw==';
  assert.deepEqual(parseImageList(dataUrl+'\nhttps://example.com/one.jpg'),[dataUrl,'https://example.com/one.jpg']);
});

test('image list parser supports comma-separated image URLs',()=>{
  assert.deepEqual(parseImageList('https://example.com/one.jpg, https://example.com/two.jpg'),['https://example.com/one.jpg','https://example.com/two.jpg']);
});

test('CSV cells neutralise spreadsheet formula prefixes',()=>{
  assert.equal(csvCell('=1+1'),"\"'=1+1\"");
  assert.equal(csvCell('  @SUM(A1:A2)'),"\"'  @SUM(A1:A2)\"");
  assert.equal(csvCell('Plain, value'), '"Plain, value"');
  assert.equal(csvCell('A "quoted" value'), '"A ""quoted"" value"');
});
