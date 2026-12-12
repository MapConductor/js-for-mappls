# @mapconductor/js-for-mappls

The framework-independent half of the MapConductor Mappls (MapmyIndia) provider:
controller, overlay renderers, designs, view state and zoom/altitude
conversion, on top of Mappls Map API3 (`mappls-web-maps`, which loads MapLibre GL JS from api.mappls.com). UI bindings add only a map view on top:
`@mapconductor/vue-for-mappls` (and `react-for-mappls` once it is switched over;
see `../VUE_PORT.md`).

Moved out of react-for-mappls without behaviour changes; only `index.ts`, the
view-state file (the React hook `useMapplsViewState` stays with the React binding) differ.
Until react-for-mappls is switched over, the same code exists in both places: fix bugs in both.

Apps do not install this directly; it comes with the binding package.

```shell
npm run build   # tsup
npm test        # 44 node:test cases, no DOM or WebGL needed
```
