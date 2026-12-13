import { BookOpen, Compass, GraduationCap, Home, PenLine, Wrench, type LucideIcon } from 'lucide-react';

export interface NavLeaf {
  label: string;
  to: string;
  end?: boolean;
}

export interface NavGroup {
  label: string;
  icon: LucideIcon;
  /** Tek bağlantılı üst öğe */
  to?: string;
  end?: boolean;
  /** Alt bağlantılar (üst öğe başlık olur) */
  children?: NavLeaf[];
}

export const NAV: NavGroup[] = [
  { label: 'Ana Sayfa', icon: Home, to: '/', end: true },
  { label: 'Öğren', icon: GraduationCap, to: '/ogren' },
  {
    label: 'Kütüphane',
    icon: BookOpen,
    children: [
      { label: 'Bölümler', to: '/kutuphane' },
      { label: 'Yetkinlikler', to: '/yetkinlikler' },
      { label: 'Egzersizler', to: '/egzersizler' },
      { label: 'Şablonlar', to: '/sablonlar' },
      { label: 'Sözlük', to: '/sozluk' },
    ],
  },
  {
    label: 'Pratik',
    icon: PenLine,
    children: [
      { label: 'Vakalar', to: '/vakalar' },
      { label: 'Role-Play Atölyesi', to: '/pratik/roleplay' },
      { label: 'ORCE Stüdyosu', to: '/pratik/orce' },
      { label: 'BARS Arenası', to: '/pratik/bars' },
      { label: 'Geri Bildirim', to: '/pratik/geri-bildirim' },
    ],
  },
  {
    label: 'Aday Hazırlık',
    icon: Compass,
    children: [
      { label: 'Hazırlık Merkezi', to: '/aday', end: true },
      { label: 'Kurum Yetkinlik Modeli', to: '/aday/yetkinlik-modeli' },
      { label: 'Ekip Üyesi Etkileşimi', to: '/aday/ekip-etkilesimi' },
      { label: 'Planlama (In-Basket)', to: '/aday/planlama' },
      { label: 'STAR Mülakat Atölyesi', to: '/aday/mulakat' },
      { label: 'Kriz Simülatörü', to: '/aday/kriz-simulatoru' },
      { label: 'Psikometrik ve SJT', to: '/aday/psikometrik-sjt' },
      { label: 'Alan Bilgisi ve Quiz', to: '/aday/alan-bilgisi' },
      { label: 'DM Günü Provası', to: '/aday/gun-provasi' },
    ],
  },
  {
    label: 'Araçlar',
    icon: Wrench,
    children: [
      { label: 'Matris Oluşturucu', to: '/araclar/matris' },
      { label: 'DM Gerekli mi?', to: '/araclar/dm-gerekli-mi' },
    ],
  },
];

export function isLeafActive(pathname: string, leaf: NavLeaf): boolean {
  return leaf.end ? pathname === leaf.to : pathname === leaf.to || pathname.startsWith(leaf.to + '/');
}
