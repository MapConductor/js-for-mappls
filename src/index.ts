// The framework-independent half of the Mappls provider. A UI binding
// (`vue-for-mappls`, `react-for-mappls`) adds only its map view component on top.
// See VUE_PORT.md.
//
// Moved out of react-for-mappls without changes, except that
// `useMapplsViewState` (a React hook) and the React map view stay with the React binding.
export { MapplsProvider } from './MapplsProvider';
export { MapplsViewController } from './MapplsViewController';
export { MapplsDesign } from './MapplsDesign';
export { MapplsViewState } from './MapplsViewState';
export type { MapplsMapDesignType } from './MapplsDesign';
export type { MapplsViewStateInterface, MapplsViewStateParams } from './MapplsViewState';
export type { MapplsConfig } from './MapplsProvider';
export { ZoomAltitudeConverter } from './zoom/ZoomAltitudeConverter';

// Mappls renders through the Mappls Map API3, which loads MapLibre GL JS (and its
// Web Worker) itself from api.mappls.com. Consumers do not need to configure a
// MapLibre worker URL. `loadMappls` is exported for advanced use (e.g. preloading
// the script); the map components load it on demand.
export { loadMappls } from './mapplsApi';
