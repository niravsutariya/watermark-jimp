const assert = require('node:assert/strict');
const { addWatermark, addTextWatermark } = require('./index');

async function test() {
    assert.equal(typeof addWatermark, 'function');
    assert.equal(typeof addTextWatermark, 'function');
    await assert.rejects(addWatermark('', '', { ratio: 2 }), /Scale Ratio/);
    await assert.rejects(addWatermark('', '', { opacity: 2 }), /Opacity/);
}

test().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
