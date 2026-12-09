export function modelConfig(apiKey, review = false) {
  const base = (process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com').replace(/\/+$/, '');
  const model = process.env.DEEPSEEK_MODEL || 'deepseek-chat';
  const key = apiKey || process.env.DEEPSEEK_API_KEY;
  if (!review) return { base, model, key };

  const reviewBase = (process.env.REVIEW_BASE_URL || base).replace(/\/+$/, '');
  if (reviewBase !== base && !process.env.REVIEW_API_KEY) {
    throw new Error('使用独立复习服务地址时，请同时配置 REVIEW_API_KEY。');
  }
  return {
    base: reviewBase,
    model: process.env.REVIEW_MODEL || model,
    key: process.env.REVIEW_API_KEY || key,
  };
}
