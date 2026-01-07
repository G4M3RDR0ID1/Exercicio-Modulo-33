const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  mode: "development",

  entry: "./src/index.js",

  devServer: {
    port: 3001,
    historyApiFallback: true
  },

  module: {
  rules: [
    {
      test: /\.js$/,
      exclude: /node_modules/,
      use: {
        loader: "babel-loader"
      }
    },
    {
      test: /\.css$/,
      use: ["style-loader", "css-loader"]
    }
  ]
}
,

  plugins: [
    new ModuleFederationPlugin({

      // Nome do micro frontend
      name: "menu",

      // Arquivo gerado para ser consumido pelo container
      filename: "remoteEntry.js",

      // Componente que será exposto
      exposes: {
        "./Menu": "./src/components/Menu"
      },

      // Dependências compartilhadas
      shared: ["react", "react-dom"]
    }),

    new HtmlWebpackPlugin({
      template: "./public/index.html"
    })
  ],

  resolve: {
    extensions: [".js", ".jsx"]
  }
};
