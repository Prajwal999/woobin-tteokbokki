import type { LocalizedText } from '../i18n/types';

export type PhotoCategory = 'shop' | 'food' | 'interior' | 'culture' | 'other';

export interface Photo {
  id: string;
  src: string;
  width: number;
  height: number;
  category: PhotoCategory;
  alt: LocalizedText;
}

export const photos: Photo[] = [
  {
    id: 'shop-front',
    src: 'shop-front.jpg',
    width: 1600,
    height: 1600,
    category: 'shop',
    alt: {
      en: 'The black storefront sign of Woobin Tteokbokki at night, with the phone number 010-5456-1091',
      ko: '밤에 촬영한 우빈 떡볶이 검은색 간판. 전화번호 010-5456-1091이 보입니다.',
    },
  },
  {
    id: 'tteokbokki',
    src: 'tteokbokki.jpg',
    width: 1600,
    height: 1200,
    category: 'food',
    alt: {
      en: 'A white plate of glossy tteokbokki rice cakes in red sauce on a wooden table',
      ko: '나무 테이블 위 흰 접시에 담긴 윤기 나는 빨간 떡볶이',
    },
  },
  {
    id: 'bungeoppang-in-hand',
    src: 'bungeoppang-in-hand.jpg',
    width: 800,
    height: 800,
    category: 'food',
    alt: {
      en: 'A person holding a golden fish-shaped bungeoppang pastry in a paper bag at Woobin',
      ko: '우빈에서 종이 봉투와 함께 노릇한 붕어빵을 들고 있는 모습',
    },
  },
  {
    id: 'interior-photo-wall-1',
    src: 'interior-photo-wall-1.jpg',
    width: 1600,
    height: 900,
    category: 'interior',
    alt: {
      en: 'A wall covered with Polaroid photos, drawings, and notes left by customers',
      ko: '손님들이 남긴 폴라로이드 사진과 그림, 메모로 가득한 벽',
    },
  },
  {
    id: 'interior-photo-wall-2',
    src: 'interior-photo-wall-2.jpg',
    width: 1600,
    height: 900,
    category: 'interior',
    alt: {
      en: 'A customer looking at the crowded photo wall inside the restaurant',
      ko: '식당 안에서 사진이 가득한 벽을 바라보는 손님',
    },
  },
  {
    id: 'interior-kaist-map',
    src: 'interior-kaist-map.jpg',
    width: 1200,
    height: 1600,
    category: 'interior',
    alt: {
      en: 'A KAIST campus map and no-smoking sign on the restaurant wall beside cheerful children’s drawings',
      ko: '밝은 어린이 그림 옆 식당 벽에 붙어 있는 KAIST 캠퍼스 지도와 금연 안내문',
    },
  },
  {
    id: 'dining-group-1',
    src: 'dining-group-1.jpg',
    width: 1600,
    height: 1200,
    category: 'culture',
    alt: {
      en: 'A group of students and the owner smiling together in front of the menu board',
      ko: '메뉴판 앞에서 함께 웃고 있는 학생들과 사장님',
    },
  },
  {
    id: 'dining-group-2',
    src: 'dining-group-2.jpg',
    width: 1600,
    height: 1200,
    category: 'culture',
    alt: {
      en: 'Students posing for a photo with the owner after a meal at Woobin Tteokbokki',
      ko: '우빈 떡볶이에서 식사 후 사장님과 함께 사진을 찍는 학생들',
    },
  },
  {
    id: 'dining-group-3',
    src: 'dining-group-3.jpg',
    width: 1600,
    height: 1200,
    category: 'culture',
    alt: {
      en: 'A cheerful group photo beside the restaurant menu board and handwritten calligraphy',
      ko: '메뉴판과 붓글씨 옆에서 밝게 찍은 단체 사진',
    },
  },
  {
    id: 'menu-board',
    src: 'menu-board.jpg',
    width: 1330,
    height: 1650,
    category: 'other',
    alt: {
      en: 'The wall menu board listing tteokbokki sets, twigim, sundae, noodles, and drinks',
      ko: '떡뛰순 세트, 튀김, 순대, 라면, 음료가 적힌 벽면 메뉴판',
    },
  },
  {
    id: 'souvenir-photo',
    src: 'souvenir-photo.jpg',
    width: 1600,
    height: 900,
    category: 'other',
    alt: {
      en: 'A small printed group photo held over a wooden table after a meal',
      ko: '식사 후 나무 테이블 위에서 들고 있는 작은 단체 사진',
    },
  },
  {
    id: 'writing-souvenir-1',
    src: 'writing-souvenir-1.jpg',
    width: 1600,
    height: 900,
    category: 'other',
    alt: {
      en: 'A hand writing on the back of a souvenir photo at the restaurant table',
      ko: '식당 테이블에서 기념 사진 뒷면에 글을 쓰는 손',
    },
  },
  {
    id: 'writing-souvenir-2',
    src: 'writing-souvenir-2.jpg',
    width: 1600,
    height: 900,
    category: 'other',
    alt: {
      en: 'A close-up of a hand adding a message to a printed photo',
      ko: '인화된 사진에 메시지를 적는 손의 클로즈업',
    },
  },
];

export const heroPhoto = photos[0];
export const menuBoardPhoto = photos.find((photo) => photo.id === 'menu-board')!;
