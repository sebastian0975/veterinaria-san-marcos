module.exports = function (config) {
  config.set({
    frameworks: ["jasmine"],

    files: [
      "src/test-setup.js",
      "src/components/Navbar.test.jsx",
      "src/data/veterinariaDB.test.js"
    ],

    preprocessors: {
      "src/test-setup.js": ["webpack"],
      "src/components/Navbar.test.jsx": ["webpack"],
      "src/data/veterinariaDB.test.js": ["webpack"]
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
        { type: "html" }
      ]
    }
  });
};