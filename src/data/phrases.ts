export interface Phrase {
  id: string;
  korean: string;
  romanization: string;
  english: string;
}

export const phrases: Phrase[] = [
  {
    id: 'hello',
    korean: '안녕하세요',
    romanization: 'annyeonghaseyo',
    english: 'Hello',
  },
  {
    id: 'this-please',
    korean: '이거 주세요',
    romanization: 'igeo juseyo',
    english: 'This one, please',
  },
  {
    id: 'tteokbokki-one',
    korean: '떡볶이 하나 주세요',
    romanization: 'tteokbokki hana juseyo',
    english: 'One tteokbokki, please',
  },
  {
    id: 'less-spicy',
    korean: '덜 맵게 해 주세요',
    romanization: 'deol maepge hae juseyo',
    english: 'Please make it less spicy',
  },
  {
    id: 'water',
    korean: '물 주세요',
    romanization: 'mul juseyo',
    english: 'Water, please',
  },
  {
    id: 'takeout',
    korean: '포장해 주세요',
    romanization: 'pojanghae juseyo',
    english: 'Takeout, please',
  },
  {
    id: 'where-pay',
    korean: '계산은 어디서 해요?',
    romanization: 'gyesaneun eodiseo haeyo?',
    english: 'Where do I pay?',
  },
  {
    id: 'delicious',
    korean: '맛있어요',
    romanization: 'masisseoyo',
    english: 'It is delicious',
  },
  {
    id: 'before-eating',
    korean: '잘 먹겠습니다',
    romanization: 'jal meokgetseumnida',
    english: 'Thank you for the meal (before eating)',
  },
  {
    id: 'after-eating',
    korean: '잘 먹었습니다',
    romanization: 'jal meogeotseumnida',
    english: 'Thank you for the meal (after eating)',
  },
  {
    id: 'take-me-here',
    korean: '이 주소로 가 주세요',
    romanization: 'i jusoro ga juseyo',
    english: 'Please take me to this address',
  },
];
