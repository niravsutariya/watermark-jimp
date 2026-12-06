# watermark-jimp

**A lightweight Node.js library for adding image and text watermarks to images using Jimp.**

[![npm version](https://img.shields.io/npm/v/watermark-jimp.svg)](https://www.npmjs.com/package/watermark-jimp)
[![npm downloads](https://img.shields.io/npm/dm/watermark-jimp.svg)](https://www.npmjs.com/package/watermark-jimp)
[![Socket Badge](https://badge.socket.dev/npm/package/watermark-jimp/2.0.0)](https://badge.socket.dev/npm/package/watermark-jimp/2.0.0)
[![GitHub stars](https://img.shields.io/github/stars/niravsutariya/watermark-jimp?style=social)](https://github.com/niravsutariya/watermark-jimp/stargazers)
[![GitHub issues](https://img.shields.io/github/issues/niravsutariya/watermark-jimp.svg)](https://github.com/niravsutariya/watermark-jimp/issues)
[![Sponsor](https://img.shields.io/badge/Sponsor-Nirav%20Sutariya-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/niravsutariya)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/niravsutariya)

---

## Overview

`watermark-jimp` is a simple and easy-to-use Node.js package that helps you protect your images by adding image or text watermarks.

Whether you want to add your company logo, copyright information, branding, or custom text, `watermark-jimp` provides a straightforward API with flexible positioning and styling options.

## Features

- 🖼️ **Image Watermark** – Overlay logos, images, or branding onto existing images.
- ✍️ **Text Watermark** – Add custom text with configurable color, size, and opacity.
- 📍 **Flexible Positioning** – Choose from nine predefined watermark positions.
- 🎨 **Custom Styling** – Control watermark opacity, dimensions, and appearance.
- 📐 **Automatic Scaling** – Resize image watermarks proportionally based on the source image.
- 📁 **Custom Output** – Specify the destination path for processed images.
- ⚡ **Promise-based API** – Easily integrate with async/await and Promise workflows.

## Installation

Install the package using your preferred package manager.

**npm**

```bash
npm install watermark-jimp
```

**Yarn**

```bash
yarn add watermark-jimp
```

**pnpm**

```bash
pnpm add watermark-jimp
```

## Quick Start

Import the package into your Node.js application:

```javascript
const watermark = require('watermark-jimp');
```

### Add an Image Watermark

```javascript
const watermark = require('watermark-jimp');

async function addImageWatermark() {
    try {
        const result = await watermark.addWatermark(
            './images/source.jpg',
            './images/logo.png',
            {
                ratio: 0.2,
                opacity: 0.7,
                position: 'bottom-right',
                dstPath: './output/watermarked.jpg',
            }
        );

        console.log('Watermark added successfully:', result);
    } catch (error) {
        console.error('Failed to add watermark:', error);
    }
}

addImageWatermark();
```

### Add a Text Watermark

```javascript
const watermark = require('watermark-jimp');

async function addTextWatermark() {
    try {
        const result = await watermark.addTextWatermark(
            './images/source.jpg',
            {
                text: '© My Company',
                color: '#ffffff',
                opacity: 0.5,
                textSize: 5,
                position: 'bottom-right',
                dstPath: './output/watermarked.jpg',
            }
        );

        console.log('Watermark added successfully:', result);
    } catch (error) {
        console.error('Failed to add watermark:', error);
    }
}

addTextWatermark();
```

## API Reference

### 1. `addWatermark(imageSource, watermarkSource, options)`

Adds an image watermark to the source image.

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `imageSource` | String | Yes | Path to the original image. |
| `watermarkSource` | String | Yes | Path to the watermark image or logo. |
| `options` | Object | No | Watermark configuration options. |

**Available Options**

| Option | Type | Default | Description |
|---|---|---|---|
| `ratio` | Number | `0.5` | Maximum proportional size of the watermark relative to the source image. |
| `opacity` | Number | `1` | Watermark opacity. |
| `position` | String | `center` | Position of the watermark. |
| `dstPath` | String | `./watermark-jimp.jpg` | Destination path for the processed image. |

**Example**

```javascript
const result = await watermark.addWatermark(
    './images/source.jpg',
    './images/logo.png',
    {
        ratio: 0.3,
        opacity: 0.6,
        position: 'top-right',
        dstPath: './output/result.jpg',
    }
);
```

### 2. `addTextWatermark(imageSource, options)`

Adds custom text as a watermark to the source image.

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `imageSource` | String | Yes | Path to the original image. |
| `options` | Object | Yes | Text watermark configuration options. |

**Available Options**

| Option | Type | Default | Description |
|---|---|---|---|
| `text` | String | `watermark-jimp` | Text to display as the watermark. |
| `color` | String | `#ffffff` | Watermark text color in hexadecimal format. |
| `opacity` | Number | `1` | Text watermark opacity. |
| `textSize` | Number | `1` | Font size preset, from `1` to `8`. |
| `position` | String | `center` | Position of the text watermark. |
| `dstPath` | String | `./watermark-jimp.jpg` | Destination path for the processed image. |

**Font Size Presets**

| Value | Font Size |
|---|---|
| `1` | 8px |
| `2` | 10px |
| `3` | 12px |
| `4` | 14px |
| `5` | 16px |
| `6` | 32px |
| `7` | 64px |
| `8` | 128px |

**Example**

```javascript
const result = await watermark.addTextWatermark(
    './images/source.jpg',
    {
        text: 'watermark-jimp',
        color: '#ffffff',
        opacity: 0.6,
        textSize: 6,
        position: 'center',
        dstPath: './output/result.jpg',
    }
);
```

## Watermark Positions

Both image and text watermarks support nine predefined positions.

| Position | Description |
|---|---|
| `top-left` | Top-left corner |
| `top-center` | Top-center |
| `top-right` | Top-right corner |
| `center-left` | Middle-left |
| `center` | Center of the image |
| `center-right` | Middle-right |
| `bottom-left` | Bottom-left corner |
| `bottom-center` | Bottom-center |
| `bottom-right` | Bottom-right corner |

## Response

Both methods return a Promise containing information about the generated image.

**Example response**

```javascript
{
    destinationPath: './output/watermarked.jpg',
    imageHeight: 1080,
    imageWidth: 1920
}
```

**Access the response**

```javascript
const result = await watermark.addWatermark(
    './images/source.jpg',
    './images/logo.png'
);

console.log(result.destinationPath);
console.log(result.imageWidth);
console.log(result.imageHeight);
```

## Error Handling

Both methods return Promises and reject when an image cannot be processed or an error occurs.

Use `try/catch` with async/await:

```javascript
try {
    const result = await watermark.addWatermark(
        './images/source.jpg',
        './images/logo.png'
    );

    console.log('Success:', result);
} catch (error) {
    console.error('Watermark processing failed:', error.message);
}
```

## Requirements

- Node.js 22 or newer
- Jimp (installed automatically as a package dependency)

Options must use a ratio greater than 0 and at most 1, opacity from 0 to 1,
one of the listed positions, and a non-empty destination path. Text colors use
six-digit hex notation (for example, `#ffffff`). Invalid options reject the
returned promise. Both methods apply defaults when options are omitted.

## Contributing

Contributions, bug reports, and feature suggestions are welcome!

If you would like to contribute:

1. Fork the repository.
2. Create a new branch for your changes.
3. Make your changes and test them.
4. Commit your changes.
5. Submit a Pull Request.

For bugs and feature requests, please create an issue:

[Report an Issue](https://github.com/niravsutariya/watermark-jimp/issues)

## Automated releases

Pushes to `master` run tests and semantic-release. Release-worthy commits automatically
create a version tag, a GitHub Release with release notes, and publish to npm.
Pull requests run tests only.

Use Conventional Commits: `fix: ...` publishes a patch, `feat: ...` a minor release,
and a `BREAKING CHANGE:` commit footer a major release. `docs:` and `chore:` alone
do not publish. For squash merges, use this format in the final squash commit.
Do not manually bump `package.json` or create release tags: semantic-release sets
the published version from Git tags; the repository's package version stays unchanged.

Before the first automated publish, configure a GitHub Actions trusted publisher
in the npm settings for `watermark-jimp`:

- Organization or user: `niravsutariya`
- Repository: `watermark-jimp`
- Workflow filename: `release.yml`
- Environment: leave blank

See [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/).
No `NPM_TOKEN` secret is required. GitHub supplies `GITHUB_TOKEN` automatically.
The existing `v1.0.1` tag is the release baseline and must remain available.

## Support the Project

If you find `watermark-jimp` useful, consider supporting its development.

Your support helps maintain the project, improve existing features, and build new functionality.

- ⭐ [Star this repository on GitHub](https://github.com/niravsutariya/watermark-jimp)
- ❤️ [Sponsor me on GitHub](https://github.com/sponsors/niravsutariya)
- ☕ [Buy Me a Coffee](https://buymeacoffee.com/niravsutariya)

Every contribution and star is appreciated!

## License

This project is licensed under the [MIT License](LICENSE).

Copyright © 2023 Nirav Sutariya.

---

**Made with ❤️ by [Nirav Sutariya](https://github.com/niravsutariya)**
