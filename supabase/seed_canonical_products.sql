-- 导入对照标准商品 (Canonical Products)
insert into canonical_products (id, slug, display_name, platform, product_type, spec, summary)
values
  ('chatgpt-plus-giftcard', 'chatgpt-plus-giftcard', 'ChatGPT Plus 礼品卡/卡密', 'OpenAI', 'subscription', 'GiftCard', '通过官方 CDK 或卡密方式自助兑换'),
  ('chatgpt-plus-recharge', 'chatgpt-plus-recharge', 'ChatGPT Plus 官方代充', 'OpenAI', 'subscription', 'Recharge', '提供账号由客服通过正规借记卡代充值'),
  ('chatgpt-plus-account', 'chatgpt-plus-account', 'ChatGPT Plus 独享成品号', 'OpenAI', 'subscription', 'Account', '已订阅 Plus 服务的成品账号，一人一号独享'),
  ('claude-pro-recharge', 'claude-pro-recharge', 'Claude Pro 官方代充', 'Anthropic', 'subscription', 'Recharge', '官方代为充值 Claude Pro 会员服务'),
  ('gemini-advanced-account', 'gemini-advanced-account', 'Gemini Advanced 独享号', 'Google', 'subscription', 'Account', '含 Gemini Advanced 会员权限的成品账号')
on conflict (id) do nothing;
