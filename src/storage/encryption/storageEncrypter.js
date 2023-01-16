import {AES} from 'react-native-crypto-js';
import CryptoJS from 'react-native-crypto-js';

export class EncodeDecode {
  cost = 100;
  encryptionLength = 'aes-256-cbc';
  constructor(salt, password) {
    this.salt = salt;
    this.password = password;
  }

  encode(data) {
    return AES.encrypt(data, this.salt).toString();
  }

  decode(encryptedData) {
    let bytes = AES.decrypt(encryptedData, this.salt);
    let originalText = bytes.toString(CryptoJS.enc.Utf8);
    return originalText;
  }
}
