import type { Input } from "./index.marko";

let sprite: SVGSVGElement | undefined;

function getSprite() {
    if (!sprite) {
        sprite = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        // Zero size instead of display:none, which stops gradients and clip paths from painting.
        sprite.style.cssText = "position:absolute;width:0;height:0";
        document.body.prepend(sprite);
    }
    return sprite;
}

class IconSymbol extends Marko.Component<Input> {
    onMount() {
        const defs = this.getEl<SVGDefsElement>("defs");
        // Only a browser render has input. Its symbol has to be parsed as SVG, which `$!{}` would not do.
        if (this.input?.symbol) {
            defs.innerHTML = this.input.symbol();
        }
        // Move the symbol out of the icon, so it outlives the icon for others that use it.
        getSprite().append(...Array.from(defs.children));
        this.destroy();
    }
}

export default IconSymbol;
