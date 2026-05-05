const stars = [
  'الإكليل','القلب','الشولة','النعائم','البلدة','سعد الذابح','سعد بلع','سعد السعود','سعد الأخبية','المقدم','المؤخر','الرشا'
];
export function getHadramiStar(dayOfYear: number) {
  return stars[Math.floor((dayOfYear - 1) / 30) % stars.length];
}
