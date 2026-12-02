module.exports = function (config) {
  config.set({
    frameworks: ["jasmine"],

    files: [
      "src/test-setup.js",
      "src/**/*.test.js*"
    ],

    preprocessors: {
      "src/test-setup.js": ["webpack"],
      "src/**/*.test.js*": ["webpack"]
    },

    webpack: {
      mode: "development",
      devtool: "inline-source-map",
      module: {
        rules: [
          {
            test: /\.jsx?$/,
            exclude: /node_modules/,
            use: {
              loader: "babel-loader",
              options: {
                envName: "test"
              }
            }
          }
        ]
      },
      resolve: {
        extensions: [".js", ".jsx"]
      }
    },

    reporters: ["progress", "coverage"],

    browsers: ["Chrome"],

    singleRun: true,

    coverageReporter: {
      dir: "coverage",
      includeAllSources: true,
      reporters: [
        { type: "text-summary" },
        { type: "text" },
        { type: "html" }
      ]
    }
  });
};