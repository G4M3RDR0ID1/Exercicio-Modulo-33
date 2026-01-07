const HtmlWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require("webpack").container.ModuleFederationPlugin;

module.exports = {
  mode: "development",

  devServer: {
    port: 3000
  },

  plugins: [

    // Plugin que gera o HTML da aplicação
    new HtmlWebpackPlugin({
      template: "./public/index.html"
    }),

    // Configuração do Module Federation
    new ModuleFederationPlugin({

      name: "container",

      remotes: {

        // Importa o micro MENU
        menu: "menu@http://localhost:3001/remoteEntry.js",

        // Importa o micro ORDER
        order: "order@http://localhost:3002/remoteEntry.js"

      },

      shared: ["react", "react-dom"]

    })

  ],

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
};
