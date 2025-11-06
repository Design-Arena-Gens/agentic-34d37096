export const metadata = {
  title: 'Chú Khỉ Trong Vườn Chuối',
  description: 'Video애니메이션 chú khỉ vui vẻ trong vườn chuối',
}

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body style={{ margin: 0, padding: 0, fontFamily: 'Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
