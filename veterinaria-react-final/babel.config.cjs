module.exports = {
  presets: [
    [
      "@babel/preset-env",
      {
        targets: {
          browsers: ["last 2 Chrome versions"]
        },
        modules: false
      }
    ],
    [
      "@babel/preset-react",
      {
        runtime: "automatic"
      }
    ]
  ],
  env: {
    test: {
      presets: [
        [
          "@babel/preset-env",
          {
            targets: {
              browsers: ["last 2 Chrome versions"]
            },
            modules: false
          }
        ],
        [
          "@babel/preset-react",
          {
            runtime: "automatic"
          }
        ],
      ],
      plugins: ["istanbul"]
    }
  }
};