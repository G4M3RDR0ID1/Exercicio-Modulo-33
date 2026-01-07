// Plugin que ajuda a gerar o HTML automaticamente
const HtmlWebpackPlugin = require("html-webpack-plugin");

// Plugin principal do Module Federation
const ModuleFederationPlugin = require("webpack").container.ModuleFederationPlugin;

module.exports = {

  // Define que o projeto está em modo de desenvolvimento
  mode: "development",

  // Configuração do servidor local do micro ORDER
  devServer: {
    port: 3002
  },

  plugins: [

    // Plugin que cria o arquivo index.html final
    new HtmlWebpackPlugin({
      template: "./public/index.html"   // Usa esse HTML como base
    }),

    // Configuração do Module Federation para expor esse micro frontend
    new ModuleFederationPlugin({

      name: "order",

      filename: "remoteEntry.js",

      // Define quais partes do projeto serão disponibilizadas externamente
      exposes: {
        "./Order": "./src/components/Order"
      },

      // Bibliotecas compartilhadas com o container e outros micros
      shared: ["react", "react-dom"]
    })
  ],

  module: {
    rules: [
      {
        test: /\.js$/,          // Regra para todos os arquivos JS
        exclude: /node_modules/, // Ignora a pasta node_modules
        use: {
          loader: "babel-loader" // Babel compila o JS moderno e JSX
        }
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"]
      }
    ]
  }
};
