import assert from 'assert';

// Regression for bayun2/lb-vue2i18n#9

const OLD_RE = /(['"`])([^'"`\n\r]*[\u4e00-\u9fa5]+[^'"`\n\r]*)(['"`])/gim;
const NEW_RE = /(['"`])((?:\.|(?!\1)[^\n\r])*?[\u4e00-\u9fa5]+(?:\.|(?!\1)[^\n\r])*?)\1/gim;

const ISSUE9 = "const description = " + String.fromCharCode(96) + "提供${this.baseInfo.name} ${obj[this.$route.query.asotype] || '关键词统计'}。移动数据分析平台。" + String.fromCharCode(96) + ";";

test('issue #9: old regex does not match the full template', () => {
  OLD_RE.lastIndex = 0;
  let full = false;
  let x;
  while ((x = OLD_RE.exec(ISSUE9))) {
    if (x[0].includes('提供') && x[0].includes('移动数据分析平台')) full = true;
  }
  assert.equal(full, false);
});

test('issue #9: new regex matches the full template', () => {
  NEW_RE.lastIndex = 0;
  const m = NEW_RE.exec(ISSUE9);
  assert.ok(m, 'expected a match');
  assert.ok(m[0].includes('提供') && m[0].includes('移动数据分析平台'), m[0]);
  assert.ok(m[0].includes("'关键词统计'"), m[0]);
  assert.equal(m[1], String.fromCharCode(96));
});

test('plain single-quoted Chinese still matches with new regex', () => {
  NEW_RE.lastIndex = 0;
  const m = NEW_RE.exec("const tip = '请输入姓名';");
  assert.ok(m);
  assert.equal(m[2], '请输入姓名');
});
