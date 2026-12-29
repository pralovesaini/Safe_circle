import apiClient from './api';
import secureStorage from './secureStorage';
import { STORAGE_KEYS } from '../constants';

export const authApi = {
  register: (payload) => apiClient.post('/auth/register', payload),
  login: (credentials) => apiClient.post('/auth/login', credentials),
  getMe: () => apiClient.get('/auth/me'),
  logout: () => apiClient.post('/auth/logout'),
  getKycChallenge: () => apiClient.get('/users/kyc/challenge'),
  getKycStatus: () => apiClient.get('/users/kyc/status'),
  submitVideoKyc: async (formData) => {
    const token = await secureStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    const baseUrl = String(apiClient.defaults.baseURL || '').replace(/\/+$/, '');
    const uploadUrl = `${baseUrl}/users/kyc`;

    // Use XMLHttpRequest instead of Expo's fetch polyfill because expo/fetch rejects
    // React Native FormData `{ uri, name, type }` file parts with "Unsupported FormDataPart".
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', uploadUrl);
      xhr.timeout = 120000;

      if (token) {
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      }

      xhr.onload = () => {
        let payload = {};
        try {
          payload = xhr.responseText ? JSON.parse(xhr.responseText) : {};
        } catch (e) {
          payload = {};
        }

        if (xhr.status >= 200 && xhr.status < 300 && payload?.success !== false) {
          resolve(payload);
          return;
        }

        const err = new Error(payload?.message || `KYC upload failed (${xhr.status || 'network'})`);
        err.status = xhr.status;
        reject(err);
      };

      xhr.onerror = () => {
        const err = new Error('Network error while uploading Video KYC. Check your connection and try again.');
        err.status = 0;
        reject(err);
      };

      xhr.ontimeout = () => {
        const err = new Error('Video KYC upload timed out. Keep your video clip under 15 seconds and try again.');
        err.status = 408;
        reject(err);
      };

      xhr.send(formData);
    });
  }
};

export default authApi;
