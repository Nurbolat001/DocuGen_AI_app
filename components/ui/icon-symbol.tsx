import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolView, SymbolWeight } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, Platform, type StyleProp, type TextStyle } from 'react-native';

// РўРёРї РґР»СЏ РёРјРµРЅРё РёРєРѕРЅРєРё: С‚РѕР»СЊРєРѕ С‚Рµ, С‡С‚Рѕ РµСЃС‚СЊ РІ MAPPING (РјРѕР¶РЅРѕ СЂР°СЃС€РёСЂСЏС‚СЊ)
export type IconSymbolName = keyof typeof MAPPING;

/**
 * РЎРѕРїРѕСЃС‚Р°РІР»РµРЅРёРµ РёРјС‘РЅ SF Symbols СЃ РёРјРµРЅР°РјРё MaterialIcons.
 * Р”РѕР±Р°РІР»СЏР№ СЃСЋРґР° РЅРѕРІС‹Рµ РїР°СЂС‹ РїРѕ РјРµСЂРµ РЅРµРѕР±С…РѕРґРёРјРѕСЃС‚Рё.
 * - РЎРїРёСЃРѕРє MaterialIcons: https://icons.expo.fyi
 * - РљР°С‚Р°Р»РѕРі SF Symbols: https://developer.apple.com/sf-symbols/
 */
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.left': 'chevron-left',
  'chevron.right': 'chevron-right',
  'tray.full': 'inventory-2',
  'doc.text': 'description',
  'doc.text.fill': 'description',
  'doc.plaintext': 'note',
  'doc.plaintext.fill': 'article',
  'doc.richtext': 'assignment',
  'doc.richtext.fill': 'assignment',
  'doc.text.magnifyingglass': 'find-in-page',
  'doc.on.doc': 'content-copy',
  'doc.badge.plus': 'note-add',
  'arrow.down.doc': 'file-download',
  'plus.circle.fill': 'add-circle',
  'person': 'person',
  'person.crop.circle': 'person',
  'briefcase': 'work',
  'calendar': 'calendar-today',
  'number': 'tag',
  'signature': 'draw',
  'building': 'business',
  'rublesign': 'currency-ruble',
  'wand.and.stars': 'auto-fix-high',
  'clock.fill': 'history',
  'clock.arrow.circlepath': 'history',
  'magnifyingglass': 'search',
  'xmark.circle.fill': 'cancel',
  'arrow.up.arrow.down': 'swap-vert',
  'square.and.arrow.up': 'ios-share',
  'exclamationmark.triangle.fill': 'warning',
  'trash.fill': 'delete',
} as const satisfies Record<string, ComponentProps<typeof MaterialIcons>['name']>;

/**
 * РЈРЅРёРІРµСЂСЃР°Р»СЊРЅС‹Р№ РєРѕРјРїРѕРЅРµРЅС‚ РёРєРѕРЅРєРё:
 * - РЅР° iOS РёСЃРїРѕР»СЊР·СѓРµС‚ РЅР°С‚РёРІРЅС‹Р№ SF Symbol (expo-symbols)
 * - РЅР° Android Рё Web вЂ” MaterialIcons (РёР· @expo/vector-icons)
 *
 * @param name вЂ” РёРјСЏ РёРєРѕРЅРєРё РІ РЅРѕС‚Р°С†РёРё SF Symbols (РґРѕР»Р¶РЅРѕ Р±С‹С‚СЊ РІ MAPPING)
 * @param size вЂ” СЂР°Р·РјРµСЂ РёРєРѕРЅРєРё (РїРѕ СѓРјРѕР»С‡Р°РЅРёСЋ 24)
 * @param color вЂ” С†РІРµС‚ РёРєРѕРЅРєРё (СЃС‚СЂРѕРєР° РёР»Рё OpaqueColorValue)
 * @param weight вЂ” РЅР°СЃС‹С‰РµРЅРЅРѕСЃС‚СЊ (С‚РѕР»СЊРєРѕ РґР»СЏ iOS, РїРѕ СѓРјРѕР»С‡Р°РЅРёСЋ 'regular')
 * @param style вЂ” РґРѕРїРѕР»РЅРёС‚РµР»СЊРЅС‹Рµ СЃС‚РёР»Рё РґР»СЏ РєРѕРЅС‚РµР№РЅРµСЂР°
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  weight = 'regular',
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  weight?: SymbolWeight;
  style?: StyleProp<TextStyle>;
}) {
  // iOS: РёСЃРїРѕР»СЊР·СѓРµРј РЅР°С‚РёРІРЅС‹Р№ SymbolView
  if (Platform.OS === 'ios') {
    return (
      <SymbolView
        name={name}
        size={size}
        tintColor={color as string} // OpaqueColorValue РЅР° iOS РЅРµ РїРѕРґРґРµСЂР¶РёРІР°РµС‚СЃСЏ, РїРѕСЌС‚РѕРјСѓ РїСЂРёРІРѕРґРёРј Рє СЃС‚СЂРѕРєРµ
        weight={weight}
        style={style}
        type="hierarchical" // РёР»Рё 'palette' / 'monochrome' вЂ” РјРѕР¶РЅРѕ РІС‹РЅРµСЃС‚Рё РІ РїСЂРѕРїСЃ РїСЂРё РЅРµРѕР±С…РѕРґРёРјРѕСЃС‚Рё
      />
    );
  }

  // Android / Web / etc: MaterialIcons
  const materialIconName = MAPPING[name] ?? 'help'; // fallback РЅР° 'help' РµСЃР»Рё РјР°РїРїРёРЅРіР° РЅРµС‚
  return (
    <MaterialIcons
      name={materialIconName}
      size={size}
      color={color as string}
      style={style}
    />
  );
}

