let state = {
  phase: "idle", // idle, loading, success, empty, error
  items: [],
  message: "",
};

let renderCallback = () => {};

export function registerRenderer(renderer) {
  renderCallback = renderer;
}

export function setState(next) {
  state = { ...state, ...next };
  renderCallback(state);
}
