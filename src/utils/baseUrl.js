let branch = process.env.GIT_BRANCH;
var baseUrl;

if (process.env.NODE_ENV === 'production') {
  if (branch == 'master') {
    baseUrl = 'https://mmtortp.vercel.app';
  } else if (branch == 'something') {
    baseUrl = 'https://something.rangetrainerpro.com';
  } else {
    baseUrl = `https://mmtortp-git-${branch}-mattmcegg.vercel.app`;
  }
} else if (branch != 'master' && process.env.NODE_ENV === 'production') {
  baseUrl = `https://mmtortp-git-${branch}-mattmcegg.vercel.app`;
} else {
  baseUrl = 'https://rtp2.ngrok.io'; // ngrok http 3000 --subdomain rtp2
  // baseUrl = 'http://localhost:3000';
}

export default baseUrl;
