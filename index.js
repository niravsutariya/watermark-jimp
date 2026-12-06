const { Jimp, loadFont, HorizontalAlign, VerticalAlign } = require('jimp');
const fonts = require('jimp/fonts');

const defaultOptions = {
    ratio: 0.5,
    color: '#ffffff',
    opacity: 1,
    dstPath: './watermark-jimp.jpg',
    text: 'watermark-jimp',
    textSize: 1,
    position: 'center',
};
const fontSizes = [8, 10, 12, 14, 16, 32, 64, 128];
const positions = {
    'top-left': [0, 0],
    'top-center': [0.5, 0],
    'top-right': [1, 0],
    'center-left': [0, 0.5],
    center: [0.5, 0.5],
    'center-right': [1, 0.5],
    'bottom-left': [0, 1],
    'bottom-center': [0.5, 1],
    'bottom-right': [1, 1],
};

function checkOptions(options) {
    if (options !== undefined && (options === null || typeof options !== 'object' || Array.isArray(options))) {
        throw new TypeError('Options must be an object.');
    }
    const result = { ...defaultOptions, ...options };
    if (!Number.isFinite(result.ratio) || result.ratio <= 0 || result.ratio > 1) {
        throw new RangeError('Scale Ratio must be greater than zero and at most one.');
    }
    if (!Number.isFinite(result.opacity) || result.opacity < 0 || result.opacity > 1) {
        throw new RangeError('Opacity must range from zero to one.');
    }
    if (typeof result.position !== 'string' || !Object.hasOwn(positions, result.position)) {
        throw new TypeError('Invalid watermark position.');
    }
    if (typeof result.dstPath !== 'string' || !result.dstPath.trim()) {
        throw new TypeError('Destination path must be a non-empty string.');
    }
    return result;
}

async function save(image, dstPath) {
    await image.write(dstPath, { quality: 100 });
    return { destinationPath: dstPath, imageHeight: image.height, imageWidth: image.width };
}

module.exports.addWatermark = async (mainImage, watermarkImage, options) => {
    options = checkOptions(options);
    const main = await Jimp.read(mainImage);
    const watermark = await Jimp.read(watermarkImage);
    const scale = Math.min(main.width / watermark.width, main.height / watermark.height) * options.ratio;
    watermark.resize({
        w: Math.max(1, Math.round(watermark.width * scale)),
        h: Math.max(1, Math.round(watermark.height * scale)),
    });
    const [x, y] = positions[options.position];
    main.composite(watermark,
        Math.round((main.width - watermark.width) * x),
        Math.round((main.height - watermark.height) * y),
        { opacitySource: options.opacity });
    return save(main, options.dstPath);
};

module.exports.addTextWatermark = async (mainImage, options) => {
    options = checkOptions(options);
    const textSize = Number(options.textSize);
    if (!Number.isInteger(textSize) || textSize < 1 || textSize > fontSizes.length) {
        throw new RangeError('Text size must range from 1 - 8.');
    }
    if (typeof options.text !== 'string') {
        throw new TypeError('Text must be a string.');
    }
    if (typeof options.color !== 'string' || !/^#[\da-f]{6}$/i.test(options.color)) {
        throw new TypeError('Color must be a six-digit hex color, such as #ffffff.');
    }
    const main = await Jimp.read(mainImage);
    const textImage = new Jimp({ width: main.width, height: main.height, color: 0 });
    const font = await loadFont(fonts[`SANS_${fontSizes[textSize - 1]}_BLACK`]);
    const [x, y] = positions[options.position];
    textImage.print({
        font, x: 0, y: 0,
        text: {
            text: options.text,
            alignmentX: [HorizontalAlign.LEFT, HorizontalAlign.CENTER, HorizontalAlign.RIGHT][x * 2],
            alignmentY: [VerticalAlign.TOP, VerticalAlign.MIDDLE, VerticalAlign.BOTTOM][y * 2],
        },
        maxWidth: main.width,
        maxHeight: main.height,
    });
    const color = parseInt(options.color.slice(1), 16);
    textImage.scan((x, y, index) => {
        textImage.bitmap.data[index] = (color >>> 16) & 255;
        textImage.bitmap.data[index + 1] = (color >>> 8) & 255;
        textImage.bitmap.data[index + 2] = color & 255;
    });
    main.composite(textImage, 0, 0, { opacitySource: options.opacity });
    return save(main, options.dstPath);
};
