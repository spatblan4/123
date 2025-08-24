export const metadata = { title: 'Ace.ai — MVP 预览', description: 'AI 行业题库 × 模拟面试 × 专家解析' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
