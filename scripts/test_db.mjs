import { createClient } from "@supabase/supabase-js";
import fs from "fs";

// 读取 .env.local 里的变量
const envContent = fs.readFileSync(".env.local", "utf-8");
const env = {};
envContent.split("\n").forEach(line => {
  const parts = line.split("=");
  if (parts.length >= 2) {
    const key = parts[0].trim();
    let val = parts.slice(1).join("=").trim();
    // 移除末尾注释
    val = val.split("#")[0].trim();
    env[key] = val;
  }
});

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY;

console.log("Supabase URL:", supabaseUrl);
console.log("Supabase Key length:", supabaseKey?.length);

const supabase = createClient(supabaseUrl, supabaseKey);

const { data, error } = await supabase.from("sources").select("*").limit(1);

if (error) {
  console.error("查询失败！详细错误：", JSON.stringify(error, null, 2));
} else {
  console.log("查询成功！数据样例：", data);
}
