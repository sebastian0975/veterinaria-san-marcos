// ============ QUÉ ES ============
// Configuración de Babel: traduce JSX y JavaScript moderno para las pruebas.
// ============ SE COMUNICA CON ============
// Recibe de: karma.conf.cjs (babel-loader)
// Llama a:   preset-env y preset-react
// ============ DÓNDE ESTÁ ============
// env.test -> agrega el plugin istanbul para medir la cobertura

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