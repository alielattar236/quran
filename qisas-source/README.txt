قصص الأنبياء والرسل والصحابة — ملفات المصدر للتسليم

هذه نسخة المصدر التي تُدمج في مشروع الملف (file-01M9R5762RKMWG3S05D7N33BNJ)،
وليست بناءً منشورًا. من يملك النشر ينسخها ويبني وينشر.

الملفات:
- Qisas.tsx            شاشة الفهرس وشاشة القصة
- qisas-data.ts        السِّيَر: ٣١ سيرة (١٣ نبيًّا + ١٨ صحابيًّا)، ١٢٧ مشهدًا
- qisas-art.tsx        الرسم المتجه البديل (يعمل حين لا توجد صورة للمشهد)
- images/*.webp        ١٦ صورة واقعية لسيرة يوسف (٧٢٠×٤٠٥، WebP جودة ٧٢، مجموعها ٥٩٢ ك.ب)

مواضع الدمج في المشروع (خمسة، كلها أسطر قليلة):
1) src/App.tsx:  import { QisasIndex, QisasStory } from './Qisas';
2) src/App.tsx:  { to: '/qisas', label: 'قصص الأنبياء', icon: 'qisas' } داخل HOME_TILES
3) src/App.tsx:  { to: '/qisas', label: 'القصص', end: false } داخل TABS
4) src/App.tsx:  if (segments[0] === 'qisas') return segments.length > 1 ? <QisasStory /> : <QisasIndex />;
5) src/tile-icons.tsx: أيقونة IconQisas + إضافتها إلى TILE_ART بمفتاح qisas
6) src/style.css: كتلة «قصص الأنبياء» في آخر الملف
7) الصور: public/qisas/*.webp  (التطبيق يقرأها من qisas/y-01.webp ...)

قاعدة الصور الثابتة: لا يُرسم نبيّ ولا صحابيّ. حين يكون حاضرًا في المشهد فهو نور أبيض فقط،
ولا شكل داخل النور. الناس الآخرون في الخلف أو على مسافة أو في الظل، ولا شخص مركزي يمكن أن يُقرأ أنه النبي.
