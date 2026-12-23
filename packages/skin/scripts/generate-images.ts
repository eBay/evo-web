"use strict";
import fs from "fs";
import path from "path";
import { html2xhtml } from "./util";
import jsdom from "jsdom";
const currentDir = path.dirname(__dirname);
const svgDir = path.resolve(currentDir, "src", "svg");
const svgIconDir = path.resolve(currentDir, "src", "svg", "icon");
const masterIconPath = path.resolve(svgDir, "icons.svg");
const { JSDOM } = jsdom;
const configFilePath = path.resolve(
    currentDir,
    "../",
    "../",
    "src",
    "data",
    "icons.json",
);
const file = fs.readFileSync(configFilePath, "utf8");
const config = JSON.parse(file);
const supportedSizes = [
    "12",
    "16",
    "18",
    "20",
    "24",
    "30",
    "32",
    "40",
    "48",
    "64",
];

async function getFiles(dir) {
    const dirents = await fs.promises.readdir(dir, { withFileTypes: true });
    const files = await Promise.all(
        dirents.map((dirent) => {
            const res = path.resolve(dir, dirent.name);
            return dirent.isDirectory() ? getFiles(res) : res;
        }),
    );
    return Array.prototype.concat(...files);
}

/**
 * Processes missing icon file prefixing
 * @param {string} dir
 * @returns promise
 */
async function processFilePrefixing(dir) {
    const aFiles = await getFiles(dir);
    await normalizeFiles(aFiles);

    // return prefixedFiles;
    return await getFiles(dir);
}

async function prefixIcon(fileDir, fileBase) {
    const renameFrom = fileDir + "/" + fileBase;
    const renameTo = fileDir + "/" + config.icons.prefix + "-" + fileBase;

    try {
        await fs.promises.rename(renameFrom, renameTo);
    } catch (e) {
        if (e) return console.log(e);
    }
}

async function normalizeFiles(svgs) {
    const svgFiles = svgs.filter(
        (f) => f.endsWith(".svg") && f !== "icons.svg",
    );

    for (let filePath of svgFiles) {
        try {
            const fileDir = path.parse(filePath).dir;
            const fileBase = path.parse(filePath).base;
            const data = await fs.promises.readFile(filePath, "utf8");
            const svgJsDom = new JSDOM(data, { contentType: "text/xml" });
            const querySelector =
                svgJsDom.window.document.querySelector("svg")!;

            querySelector.hasAttribute("height") &&
                querySelector.removeAttribute("height");
            querySelector.hasAttribute("width") &&
                querySelector.removeAttribute("width");

            await fs.promises.writeFile(
                filePath,
                await html2xhtml(svgJsDom, true),
            );

            if (
                !fileBase.startsWith("icon-") &&
                !fileBase.startsWith("star-rating-") &&
                !fileBase.startsWith("image-placeholder")
            ) {
                await prefixIcon(fileDir, fileBase);
            }
        } catch (e) {
            console.log(e, filePath);
        }
    }

    return svgFiles;
}

function sortMethod({ id: a }, { id: b }) {
    if (a < b) {
        return -1;
    }
    if (a > b) {
        return 1;
    }
    return 0;
}

function sortMethodObj(a: ImageList, b: ImageList) {
    const aName = a.name ?? "";
    const bName = b.name ?? "";

    if (aName < bName) {
        return -1;
    }
    if (aName > bName) {
        return 1;
    }
    return 0;
}

interface ImageList {
    name?: string;
    size: string;
    height: string;
    width: string;
}

class GenerateImages {
    declare imageList: ImageList[];
    declare svgs: string[];
    declare masterIconSymbols: jsdom.JSDOM;
    declare masterDocument: Document;

    declare masterList: SVGElement[];

    constructor(files, masterIconFile) {
        this.imageList = [];
        this.svgs = files.filter(
            (f) => f.endsWith(".svg") && f !== "icons.svg",
        );
        this.masterIconSymbols = new JSDOM(masterIconFile);
        this.masterDocument = this.masterIconSymbols.window.document;
        this.masterList = [];
    }

    processSymbolToSVG(symbol, name) {
        const newSVGCode = symbol.outerHTML
            .replace("<svg", "<symbol")
            .replace("</svg", "</symbol");

        const svgJsDom = new JSDOM(newSVGCode, { contentType: "text/xml" });
        const svgFragment = svgJsDom.window.document.querySelector("symbol")!;
        svgFragment.setAttribute("id", name);
        svgFragment.removeAttribute("xmlns");
        svgFragment.removeAttribute("width");
        svgFragment.removeAttribute("height");
        const defs = svgFragment.querySelector("defs");
        if (defs) {
            while (defs.firstChild) {
                svgFragment.appendChild(defs.firstChild);
            }
            defs.remove();
        }

        return svgFragment;
    }

    async processSvg(filePath, filename) {
        const data = await fs.promises.readFile(filePath, "utf8");
        const symbols = JSDOM.fragment(data);
        const symbol = symbols.querySelector("svg");
        const nameObj = stripName(filename);
        const isAllowedInDocs =
            config.icons.skipDocs.indexOf(nameObj.simpleName) === -1 &&
            (config.icons.deprecated === null ||
                !config.icons.deprecated.some((dep) => dep.name === nameObj.simpleName));

        if (!symbol) {
            throw new Error(`No <svg> element found in ${filename}`);
        }

        const viewBox = (symbol.getAttribute("viewBox") ?? "")
            .trim()
            .split(/[\s,]+/);
        const [, , width, height] = viewBox;

        if (
            viewBox.length !== 4 ||
            !viewBox.every((value) => Number.isFinite(Number(value))) ||
            !(Number(width) > 0 && Number(height) > 0)
        ) {
            throw new Error(`Icon "${filename}" has no usable viewBox`);
        }

        if (isAllowedInDocs) {
            this.imageList.push({
                name: nameObj.fullName,
                size: nameObj.size,
                height,
                width,
            });
        }
        // console.log("Processing SVG:", symbol, filename);
        // Need to parse it before pushing
        this.masterList.push(this.processSymbolToSVG(symbol, filename));

        if (config.icons.skip.indexOf(filename) > -1) {
            return;
        }
    }

    async run() {
        const masterSvg = this.masterDocument.querySelector("svg")!;

        while (masterSvg.lastChild) {
            masterSvg.removeChild(masterSvg.lastChild);
        }

        await Promise.all(
            this.svgs.map(async (filePath) => {
                const filename = path.parse(filePath).name;
                // console.log(filename);
                await this.processSvg(filePath, filename);
            }),
        );

        this.imageList.sort(sortMethodObj);
        config.icons.list = this.imageList;

        await fs.promises.writeFile(configFilePath, JSON.stringify(config));

        this.masterList.sort(sortMethod);
        this.masterList.forEach((symbol) => {
            this.masterDocument.querySelector("svg")!.appendChild(symbol);
        });

        const fileOutput = await html2xhtml(this.masterIconSymbols);
        await fs.promises.writeFile(masterIconPath, fileOutput);
    }
}

function stripName(name) {
    const matcher = new RegExp(
        `^((?:icon-|program-badge-|star-rating-)?)([\\w-]+?)((?:|-small))$`,
    );
    const sizeMatcher = new RegExp(`(${supportedSizes.join("|")})(?:-\\w+)?$`);

    const nameMatch = name.match(matcher);
    if (nameMatch) {
        const [, prefix, newName, postfix] = nameMatch;
        const sizeMatch = name.match(sizeMatcher);
        let size;
        let rawSize;
        if (sizeMatch) {
            size = sizeMatch[0];
            rawSize = sizeMatch[1];
        }

        const fullName = `${newName}${postfix}`;
        return {
            prefix,
            name: newName,
            postfix,
            size,
            rawSize,
            simpleName: prefix === "icon-" ? fullName : `${prefix}${fullName}`,
            fullName,
        };
    }
    return {
        name,
    };
}

async function runGenerate() {
    debugger;
    const files = await processFilePrefixing(svgIconDir);

    // const files = await getFiles(svgIconDir);
    const masterIconFile = await fs.promises.readFile(masterIconPath);

    const gen = new GenerateImages(files, masterIconFile);
    await gen.run();
}

export { runGenerate };
