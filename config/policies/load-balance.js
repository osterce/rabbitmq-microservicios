let counter = 0;
const targets = [
  'serviceA-1',
  'serviceA-2',
  'serviceA-3'
];

module.exports = {
  name: 'load-balance',
  policy: (actionParams) => {
    return (req, res, next) => {
      // Round Robin
      const target = targets[counter % targets.length];
      counter++;

      // Guardar en la request para que la política proxy la use
      req.egContext.targetEndpoint = target;
      next();
    };
  }
};