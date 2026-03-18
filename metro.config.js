'use strict';

const { getDefaultConfig } = require('metro-config');

module.exports = (async () => {
  const defaultConfig = await getDefaultConfig();

  return {
    ...defaultConfig,
    resolver: {
      // Add resolver config here
    },
    transformer: {
      // Add transformer config here
    },
  };
})();