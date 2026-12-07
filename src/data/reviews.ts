import type { LocalizedText } from '../i18n/types';
import { asset } from '../lib/assets';

export interface StoredReview {
  id: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
  photos: string[];
}

export interface SampleReview {
  id: string;
  name: string;
  rating: number;
  comment: LocalizedText;
  createdAt: string;
  photos: string[];
  sample: true;
}

// Sample reviews are examples only. Delete or edit this array before publishing.
export const sampleReviews: SampleReview[] = [
  {
    id: 'sample-1',
    name: 'Maya',
    rating: 5,
    comment: {
      en: 'My first tteokbokki in Korea! The owner was patient with my beginner Korean and showed me how to order the set.',
      ko: '한국에서 처음 먹은 떡볶이였어요! 사장님이 제 서툰 한국어를 기다려 주시고 세트 주문 방법도 알려 주셨어요.',
    },
    createdAt: '2026-11-18T12:30:00.000Z',
    photos: [asset('images/tteokbokki.jpg')],
    sample: true,
  },
  {
    id: 'sample-2',
    name: 'Lucas',
    rating: 5,
    comment: {
      en: 'Close to KAIST, cheap, and very filling. The 떡뛰순 set is a great first order because you get tteokbokki, twigim, and sundae together.',
      ko: 'KAIST에서 가깝고 가격도 착하고 양도 많아요. 떡볶이, 튀김, 순대를 한 번에 먹을 수 있는 떡뛰순 세트를 처음 메뉴로 추천해요.',
    },
    createdAt: '2026-11-09T09:10:00.000Z',
    photos: [asset('images/bungeoppang-in-hand.jpg')],
    sample: true,
  },
  {
    id: 'sample-3',
    name: 'Sofia',
    rating: 4,
    comment: {
      en: 'I was nervous about ordering, but pointing at the menu worked perfectly. The fried twigim snack was my favorite part.',
      ko: '주문이 어려울까 걱정했는데 메뉴판을 가리키니 잘 통했어요. 저는 튀김이 제일 맛있었어요.',
    },
    createdAt: '2026-10-27T14:05:00.000Z',
    photos: [asset('images/menu-board.jpg')],
    sample: true,
  },
];
