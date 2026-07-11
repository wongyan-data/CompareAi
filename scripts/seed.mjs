import { createClient } from "@supabase/supabase-js";
import fs from "fs";

// 1. 读取环境变量
const envContent = fs.readFileSync(".env.local", "utf-8");
const env = {};
envContent.split("\n").forEach(line => {
  const parts = line.split("=");
  if (parts.length >= 2) {
    const key = parts[0].trim();
    let val = parts.slice(1).join("=").trim();
    val = val.split("#")[0].trim();
    env[key] = val;
  }
});

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

console.log("正在向 Supabase 注入初始商户源 (sources)...");
const sources = [
  { id: 'aisou-pro', name: 'Aisou智充', base_url: 'https://aisou.pro', entry_url: 'https://aisou.pro/', collection_method: 'http', collector_kind: 'kami', enabled: true, notes: '公开接口自动采集。' },
  { id: 'auto-subscribe', name: 'Auto Subscribe', base_url: 'https://shop.auto-subscribe.com', entry_url: 'https://shop.auto-subscribe.com/', collection_method: 'http', collector_kind: 'dujiao', enabled: true, notes: '公开接口自动采集。' },
  { id: 'qxvx-pay', name: 'QXVX Pay', base_url: 'https://pay.qxvx.cn', entry_url: 'https://pay.qxvx.cn/', collection_method: 'http', collector_kind: 'shopApi', enabled: true, notes: 'ShopApi 自动采集。' },
  { id: 'ldxp-jinyao', name: 'LDXP 金钥', base_url: 'https://pay.ldxp.cn', entry_url: 'https://pay.ldxp.cn/shop/jinyao', collection_method: 'http', collector_kind: 'shopApi', enabled: true, notes: 'ShopApi 自动采集；如遇风控由本地脚本继续尝试。' },
  { id: 'opensora-aifk', name: 'AUTO FK', base_url: 'https://aifk.opensora.de', entry_url: 'https://aifk.opensora.de/', collection_method: 'http', collector_kind: 'opensoraHtml', enabled: true, notes: '公开页面能读到部分商品、价格和库存。' },
  { id: 'caowo-store', name: 'GPT专卖-cw', base_url: 'https://caowo.store', entry_url: 'https://caowo.store/', collection_method: 'http', collector_kind: 'kami', enabled: true, notes: '公开接口自动采集。' },
  { id: 'makerich-club', name: 'AI创富俱乐部', base_url: 'https://makerich.club', entry_url: 'https://makerich.club/', collection_method: 'http', collector_kind: 'makerichHtml', enabled: true, notes: '公开页面可读到推荐商品。' },
  { id: 'ldxp-pixelshop', name: 'LDXP Pixelshop', base_url: 'https://pay.ldxp.cn', entry_url: 'https://pay.ldxp.cn/shop/pixelshop', collection_method: 'http', collector_kind: 'shopApi', enabled: true, notes: 'ShopApi 自动采集；如遇风控由本地脚本继续尝试。' }
];

const { error: err1 } = await supabase.from("sources").upsert(sources);
if (err1) {
  console.error("写入 sources 失败:", err1);
} else {
  console.log("写入 sources 成功！");
}

console.log("正在向 Supabase 注入初始对照商品 (canonical_products)...");
const products = [
  { id: 'chatgpt-plus-giftcard', slug: 'chatgpt-plus-giftcard', display_name: 'ChatGPT Plus 礼品卡/卡密', platform: 'OpenAI', product_type: 'subscription', spec: 'GiftCard', summary: '通过官方 CDK 或卡密方式自助兑换' },
  { id: 'chatgpt-plus-recharge', slug: 'chatgpt-plus-recharge', display_name: 'ChatGPT Plus 官方代充', platform: 'OpenAI', product_type: 'subscription', spec: 'Recharge', summary: '提供账号由客服通过正规借记卡代充值' },
  { id: 'chatgpt-plus-account', slug: 'chatgpt-plus-account', display_name: 'ChatGPT Plus 独享成品号', platform: 'OpenAI', product_type: 'subscription', spec: 'Account', summary: '已订阅 Plus 服务的成品账号，一人一号独享' },
  { id: 'claude-pro-recharge', slug: 'claude-pro-recharge', display_name: 'Claude Pro 官方代充', platform: 'Anthropic', product_type: 'subscription', spec: 'Recharge', summary: '官方代为充值 Claude Pro 会员服务' },
  { id: 'gemini-advanced-account', slug: 'gemini-advanced-account', display_name: 'Gemini Advanced 独享号', platform: 'Google', product_type: 'subscription', spec: 'Account', summary: '含 Gemini Advanced 会员权限的成品账号' }
];

const { error: err2 } = await supabase.from("canonical_products").upsert(products);
if (err2) {
  console.error("写入 canonical_products 失败:", err2);
} else {
  console.log("写入 canonical_products 成功！");
}
