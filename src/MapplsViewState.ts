import {
  MapViewState,
  type MapViewStateInterface,
  type MapCameraPosition,
  MapCameraPosition as MapCameraPositionNS,
  createRandomId,
} from '@mapconductor/js-sdk-core';
import { MapplsDesign, type MapplsMapDesignType } from './MapplsDesign';

export interface MapplsViewStateInterface
  extends MapViewStateInterface<MapplsMapDesignType> {
  /** Mappls Cloud API key used to load the style/tiles. */
  readonly apiKey: string;
}

export interface MapplsViewStateParams {
  id?: string;
  /** Mappls Cloud API key. Required for the map/tiles to load. */
  apiKey?: string;
  mapDesignType?: MapplsMapDesignType;
  cameraPosition?: MapCameraPosition;
}

export class MapplsViewState
  extends MapViewState<MapplsMapDesignType>
  implements MapplsViewStateInterface {
  readonly apiKey: string;
  private _mapDesignType: MapplsMapDesignType;

  constructor({
    id = createRandomId(),
    apiKey = '',
    mapDesignType = MapplsDesign.Default,
    cameraPosition = MapCameraPositionNS.Default,
  }: MapplsViewStateParams = {}) {
    super({ id, cameraPosition });
    this.apiKey = apiKey;
    this._mapDesignType = mapDesignType;
  }

  override get mapDesignType(): MapplsMapDesignType {
    return this._mapDesignType;
  }

  override set mapDesignType(value: MapplsMapDesignType) {
    this._mapDesignType = value;
    // Applied live by the controller; the view does not rebuild the map.
    const controller = this.attachedMapController as { setMapDesignType?: (design: MapplsMapDesignType) => void } | null;
    controller?.setMapDesignType?.(value);
    // Tells a view that only redraws on tracked changes (Vue) that the design
    // changed. Optional call: a js-sdk-core without it (0.5.0) simply has no listener.
    this.notifyMapDesignTypeChanged?.();
  }

  // Called by MapplsView when controller is initialized

  // Called by MapplsView when camera position changes

  // If zoom/bearing/tilt are all 0, treat as position-only update (matches Android/iOS behavior)
}
