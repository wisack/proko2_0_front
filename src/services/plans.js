import axios from 'axios'
import config from '../utils/config'
const baseUrl = 'http://localhost:3001/api/koulutus'

const getConfig = () => {
    return config.auth()
}
/*
export const getPlans = async () => {
    const response = await axios.get(baseUrl, getConfig())
    return response.data
}

export const createPlans = async (plans) => {
    const response = await axios.post(baseUrl, plans, getConfig())
    return response.data
}
*/

export const getFullText = async (selectedLanguage) => {
    const response = await axios.get(`${baseUrl}/fulltext`, { params: { selectedLanguage }, ...getConfig() })
    return response.data
}

export const createFullText = async (content, selectedLanguage) => {
  const response = await axios.post(`${baseUrl}/fulltext`, { content, selectedLanguage }, getConfig());
  return response.data;
};

export const getKoulutukset = async (selectedLanguage) => {
  const res = await axios.get(baseUrl, { params: { selectedLanguage }, ...getConfig() });
  return res.data;
};

export const saveKoulutukset = async (koulutukset, selectedLanguage) => {
  const res = await axios.post(baseUrl, { koulutukset, selectedLanguage }, getConfig());
  return res.data;
};

export const getTuntiRajat = async (selectedLanguage) => {
  const res = await axios.get(`${baseUrl}/tuntirajat`, { params: { selectedLanguage }, ...getConfig() });
  return res.data;
}

export const saveTuntiRajat = async (limits, selectedLanguage) => {
  const res = await axios.post(`${baseUrl}/tuntirajat`, { limits, selectedLanguage }, getConfig());
  return res.data;
};

export const setSuunnitelmatToggle = async (suunnitelmatToggle, role) => {
    const response = await axios.post(`${baseUrl}/suunnitelmatToggle`, { suunnitelmatToggle, role }, getConfig())
    return response.data
}

export const getSuunnitelmatToggle = async (role) => {
  const response = await axios.get(`${baseUrl}/suunnitelmatToggle`, { params: { role }, ...getConfig() })
  return response.data.suunnitelmatToggle;
};