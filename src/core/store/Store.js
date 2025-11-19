export class Store {
  constructor(initialState = {}, reducers = {}) {
    this.state = { ...initialState };
    this.reducers = reducers;
    this.subscribers = new Set();
    this.middlewares = [];
  }

  use(middleware) {
    this.middlewares.push(middleware);
  }

  subscribe(callback) {
    this.subscribers.add(callback);

    return () => this.subscribers.delete(callback);
  }

  getState() {
    return { ...this.state };
  }

  async dispatch(action) {
    let processedAction = action;

    for (const middleware of this.middlewares) {
      processedAction = await middleware(
        processedAction,
        this.getState(),
        this
      );
    }

    if (!processedAction) return;

    const { type, payload } = processedAction;
    const reducer = this.reducers[type];

    if (!reducer) {
      console.warn(`No reducer found for action type: ${type}`);
      return;
    }

    try {
      const prevState = this.getState();
      const newState = reducer(prevState, payload);

      this.state = { ...newState };

      this.subscribers.forEach((callback) => {
        callback(this.getState(), prevState, action);
      });

      return processedAction;
    } catch (error) {
      console.error(`Error in reducer for ${type}:`, error);
    }
  }
}
