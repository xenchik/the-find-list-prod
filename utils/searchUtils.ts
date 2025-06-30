import axios from 'axios';

export async function searchBagsOnEbay(query: string) {
  const url = `https://svcs.ebay.com/services/search/FindingService/v1`;

  const params = {
    'OPERATION-NAME': 'findItemsByKeywords',
    'SERVICE-VERSION': '1.0.0',
    'SECURITY-APPNAME': process.env.EBAY_APP_ID,
    'RESPONSE-DATA-FORMAT': 'JSON',
    'REST-PAYLOAD': '',
    'keywords': query,
    'categoryId': '169291',
    'outputSelector': 'PictureURLLarge'
  };

  const { data } = await axios.get(url, { params });
  return data.findItemsByKeywordsResponse?.[0]?.searchResult?.[0]?.item || [];
}
