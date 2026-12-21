# Binary Loader

A CSS loading indicator with a stream of binary digits falling onto a layered chip. The indicator runs without JavaScript or external assets.

**[Open the interactive demo](https://mykyta-mokhynia.github.io/loader_binary/)**

[![Animated preview of the binary loader](preview.gif)](https://mykyta-mokhynia.github.io/loader_binary/)

## Use it

1. Copy the markup from [loader.html](loader.html) into your loading state.
2. Link [loader.css](loader.css), or use **Copy CSS** in the demo to get the complete stylesheet with your settings.
3. Hide or remove the element when your content is ready. In Angular, put `*ngIf="!isReady"` on the outer div if you use NgIf.

The component is inline-sized. Center it in your own container with `display: grid; place-items: center`. Add a background to the container if needed. The theme switch previews the background and sets the label color.

## Customize

Set these properties after the base stylesheet or on the element itself.

```css
.binary-loader {
  --binary-size: 180px;
  --binary-color: #57b5ff;
  --binary-text: #ffffff;
  --binary-duration: 1.2s;
}
```

Size scales the whole drawing and is capped on small screens. Shorter durations make the digits fall faster. The text label is announced as a status while the digits are hidden from assistive technology. Reduced motion pauses the animation by default.

## Run locally

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [localhost:8000](http://127.0.0.1:8000/). The demo uses plain HTML, CSS and JavaScript. The Sass entry point forwards the same CSS for projects using Sass.
