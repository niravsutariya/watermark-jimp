const assert = require('node:assert/strict');
const { mkdtemp, rm } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { Jimp, intToRGBA } = require('jimp');
const { addWatermark, addTextWatermark } = require('./index');

async function test() {
    const directory = await mkdtemp(join(tmpdir(), 'watermark-jimp-'));
    const previousDirectory = process.cwd();
    try {
        const source = join(directory, 'source.png');
        const logo = join(directory, 'logo.png');
        const dstPath = join(directory, 'output.png');
        await new Jimp({ width: 200, height: 100, color: 0x000000ff }).write(source);
        await new Jimp({ width: 20, height: 20, color: 0xff0000ff }).write(logo);
        const positions = {
            'top-left': [0, 0], 'top-center': [75, 0], 'top-right': [150, 0],
            'center-left': [0, 25], center: [75, 25], 'center-right': [150, 25],
            'bottom-left': [0, 50], 'bottom-center': [75, 50], 'bottom-right': [150, 50],
        };
        for (const [position, [x, y]] of Object.entries(positions)) {
            const result = await addWatermark(source, logo, { position, dstPath });
            assert.deepEqual(result, { destinationPath: dstPath, imageWidth: 200, imageHeight: 100 });
            const image = await Jimp.read(dstPath);
            assert.equal(image.getPixelColor(x, y), 0xff0000ff, position);
            assert.equal(image.getPixelColor(x + 49, y + 49), 0xff0000ff, position);
            assert.equal(image.getPixelColor(x === 0 ? 50 : x - 1, y), 0x000000ff, position);
        }
        for (const opacity of [0, 0.5, 1]) {
            await addWatermark(source, logo, { opacity, dstPath });
            const pixel = intToRGBA((await Jimp.read(dstPath)).getPixelColor(80, 30));
            assert.ok(Math.abs(pixel.r - opacity * 255) <= 1);
            assert.equal(pixel.a, 255);
        }
        for (let textSize = 1; textSize <= 8; textSize++) {
            await addTextWatermark(source, { text: 'A', textSize, color: '#ff0000', dstPath });
            const image = await Jimp.read(dstPath);
            assert.equal(image.width, 200);
            assert.equal(image.height, 100);
            assert.ok(image.bitmap.data.some((value, i) => i % 4 === 0 && value > 0), `font ${textSize}`);
            assert.ok(image.bitmap.data.every((value, i) => ![1, 2].includes(i % 4) || value === 0));
        }
        for (const position of Object.keys(positions)) {
            await addTextWatermark(source, { text: 'A', position, dstPath });
            const image = await Jimp.read(dstPath);
            const pixels = [];
            image.scan((x, y, i) => { if (image.bitmap.data[i] > 0) pixels.push([x, y]); });
            assert.ok(pixels.length > 0, position);
            const xs = pixels.map(([x]) => x);
            const ys = pixels.map(([, y]) => y);
            if (position.endsWith('left')) assert.ok(Math.max(...xs) < 20);
            if (position.endsWith('right')) assert.ok(Math.min(...xs) > 180);
            if (position.startsWith('top')) assert.ok(Math.max(...ys) < 20);
            if (position.startsWith('bottom')) assert.ok(Math.min(...ys) > 80);
        }
        await addTextWatermark(source, { opacity: 0, dstPath });
        assert.deepEqual((await Jimp.read(dstPath)).bitmap.data, (await Jimp.read(source)).bitmap.data);
        await addTextWatermark(source, { text: 'A', opacity: 0.5, dstPath });
        const translucent = await Jimp.read(dstPath);
        assert.ok(translucent.bitmap.data.some((value, i) => i % 4 === 0 && value > 0));
        assert.ok(translucent.bitmap.data.every((value, i) => i % 4 === 3 || value <= 128));
        process.chdir(directory);
        await addWatermark(source, logo);
        await addTextWatermark(source);
        assert.equal((await Jimp.read('watermark-jimp.jpg')).width, 200);
        for (const method of [addWatermark, addTextWatermark]) {
            const call = options => method === addWatermark ? method(source, logo, options) : method(source, options);
            for (const ratio of [0, -1, 2, NaN, Infinity, '0.5']) await assert.rejects(call({ ratio }), /Scale Ratio/);
            for (const opacity of [-1, 2, NaN, Infinity, '0.5']) await assert.rejects(call({ opacity }), /Opacity/);
            await assert.rejects(call(null), /Options/);
            await assert.rejects(call({ position: 'toString' }), /position/);
            await assert.rejects(call({ dstPath: '' }), /Destination/);
        }
        await assert.rejects(addTextWatermark(source, { textSize: 9 }), /Text size/);
        await assert.rejects(addTextWatermark(source, { color: 'red' }), /Color/);
        await assert.rejects(addWatermark('missing.png', logo));
        await assert.rejects(addTextWatermark('missing.png'));
        console.log('Image, text, positioning, opacity, defaults, and validation tests passed.');
    } finally {
        process.chdir(previousDirectory);
        await rm(directory, { recursive: true, force: true });
    }
}

test().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
