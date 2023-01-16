import AsyncStorage from '@react-native-async-storage/async-storage';
import {EncodeDecode} from './encryption/storageEncrypter';
import {AES} from 'react-native-crypto-js';
import CryptoJS from 'react-native-crypto-js';

const ENC_SALT = 'SMartCasHmoBiLe';

export class BaseResponse {
  constructor({status = false, data, message, error} = {}) {
    if (status) {
      this.status = status;
    }
    this.data = data;
    this.message = message;
    if (error) {
      //this.error = true;
      this.message = error;
    }
  }

  status = false;
  data = {};
  message = '';

  getResponse(type = '*') {
    if (type === 'data') {
      delete this.status;
      return this.data;
    }

    return this;
  }
}

export function log(key, message, ...optionalParams) {
  if (key === 'intro') {
    if (optionalParams) {
      console.log(message, optionalParams);
    } else {
      console.log(message);
    }
  }
}


export const storeData = async (key, value) => {
  const response = new BaseResponse();
  try {
    const encodeDecode = new EncodeDecode(ENC_SALT);
    await AsyncStorage.setItem(`@${key}`, encodeDecode.encode(value));
    response.status = true;
  } catch (e) {
    // saving error
    log('intro', e);
    response.message = 'An error occurred saving locally.';
  }
  return response;
};

export const storeObject = async (key, value) => {
  const response = new BaseResponse();
  try {
    const encodeDecode = new EncodeDecode(ENC_SALT);
    value = {...{data: value}, ...{datetime: new Date().toUTCString()}};
    await AsyncStorage.setItem(
      `@${key}`,
      encodeDecode.encode(JSON.stringify(value)),
    );
    response.status = true;
    response.data = {key,value};
  } catch (e) {
    // saving error
    log('intro', e);
    response.message = 'An error occurred saving locally.';
  }
  return response;
};

export const getData = async key => {
  const response = new BaseResponse();
  try {
    const encodeDecode = new EncodeDecode(ENC_SALT);
    const value = await AsyncStorage.getItem(`@${key}`);
    if (value !== null && value !== undefined) {
      // value previously stored
      response.data = encodeDecode.decode(value);
      response.status = true;
    } else {
      response.message = 'Local value not found.';
    }
  } catch (e) {
    log('intro', e);
    response.message = 'An error occurred fetching locally.';
  }
  return response;
};

export async function getObject(key) {
  const response = new BaseResponse();
  try {
    const encodeDecode = new EncodeDecode(ENC_SALT);
    const value = await AsyncStorage.getItem(`@${key}`);
    if (value !== null) {
      // value previously stored
      response.data = JSON.parse(encodeDecode.decode(value));
      response.status = true;
      response.message = 'Local value retrieved.';
    } else {
      response.message = 'Local value not found.';
    }
  } catch (e) {
    log('intro', e);
    response.message = 'An error occurred fetching locally.';
  }
  return response;
}

export const getAllKeys = async () => {
  const response = new BaseResponse();
  try {
    const value = await AsyncStorage.getAllKeys();
    if (value !== null) {
      // value previously stored
      response.data = value;
      response.status = true;
    } else {
      response.message = 'Local value not found.';
    }
  } catch (e) {
    log('intro', e);
    response.message = 'An error occurred fetching locally.';
  }
  return response;
};

export const updateData = async (key, value) => {
  const response = new BaseResponse();
  try {
    await removeKey(key);
    await storeData(key, value);
    response.data = value;
    response.status = true;
  } catch (e) {
    log('intro', e);
    response.message = 'An error occurred.';
  }
};

export const updateObject = async (key, value) => {
  const response = new BaseResponse();
  try {
    await removeKey(key);
    await storeObject(key, value);
    response.data = value;
    response.status = true;
  } catch (e) {
    log('intro', e);
    response.message = 'An error occurred.';
  }
};

export const removeKey = async key => {
  const response = new BaseResponse();
  try {
    await AsyncStorage.removeItem(`@${key}`);
    response.status = true;
  } catch (e) {
    // saving error
    log('intro', e);
    response.message = 'An error occurred.';
  }
  return response;
};

export const emptyStorage = async () => {
  const response = new BaseResponse();
  try {
    await AsyncStorage.clear();
    response.status = (await AsyncStorage.getAllKeys()).length === 0;
  } catch (e) {
    // saving error
    log('intro', 'Empty storage failed', e);
    response.message = 'An error occurred.';
  }
  return response;
};
