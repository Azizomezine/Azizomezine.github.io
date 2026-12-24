// Lets the browser answer a tap or a scroll between two heavy steps.
export const breathe = () => new Promise((done) => setTimeout(done));
