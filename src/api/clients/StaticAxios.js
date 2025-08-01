const {default: Axios} = require('axios');

export class StaticAxios {
  static source = Axios.CancelToken.source();

  static getSource = () => {
    source = Axios.CancelToken.source();
  };
}
