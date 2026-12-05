import type { LocalizedText } from '../i18n/types';

export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface OpeningHour {
  day: Weekday;
  opens: string;
  closes: string;
}

export const restaurant = {
  nameKo: '우빈 떡볶이',
  nameEn: 'Woobin Tteokbokki',
  branchKo: '카이스트본점',
  branchEn: 'KAIST Branch',
  address: {
    ko: '대전광역시 유성구 어은로58번길 12',
    // TODO: verify this English address against Google Maps before publishing.
    en: '12 Eoeun-ro 58beon-gil, Yuseong-gu, Daejeon',
  } satisfies LocalizedText,
  area: {
    ko: '대전 유성구 어은동 · KAIST 인근',
    en: 'Eoeun-dong, Yuseong-gu, Daejeon · near KAIST',
  } satisfies LocalizedText,
  // Phone number read from the storefront sign in Photos/download.jpeg.
  // The number printed under 계좌번호 on the menu board is an account number, not a phone.
  phone: '010-5456-1091',
  googleMapsUrl:
    'https://www.google.com/maps/place/%EC%9A%B0%EB%B9%88%EB%96%A1%EB%B3%B6%EC%9D%B4/data=!3m8!1e2!3m6!1sCIABIhDn1_sb21N49TNpsgyTv1qZ!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAABkmLffNyXNAlG29NVTTywlYjNLUSNSWiSgDvWEVPkyJ5J7hhqygX1IF80EIup8Jjs8AkkUrLKHcLIXDw38_utlCdllwnvhguGweikq-sCHXflobw9Ro4yWW7Fs8UWemK3g5kAr5GbtBHc6lhkD%3Dw86-h114-k-no!7i4284!8i5712!4m5!3m4!1s0x35654bbe944a9e77:0x79528475667b5b74!10e5!16s%2Fg%2F11fxdzn09p!20s8Q899975%2B447?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D',
  naverMapsUrl: 'https://naver.me/5MvLANCD',
  hours: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map((day) => ({
    day: day as Weekday,
    opens: '1:00 PM',
    closes: '1:00 AM',
  })),
  hoursNote: {
    ko: '매일 오후 1시부터 새벽 1시까지 영업합니다.',
    en: 'Open every day from 1:00 PM to 1:00 AM.',
  } satisfies LocalizedText,
};

export const fullAddress = (language: 'en' | 'ko') => restaurant.address[language];
