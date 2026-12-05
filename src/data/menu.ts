export interface MenuItem {
  id: string;
  name: string;
  price: number;
  photo: string;
}

export const menuItems: MenuItem[] = [
  {
    id: 'tteokbokki',
    name: '떡볶이 (Tteokbokki)',
    price: 4500,
    photo: 'tteokbokki.jpg',
  },
  {
    id: 'bungeoppang',
    name: '붕어빵 (Bungeoppang)',
    price: 2000,
    photo: 'dish-bungeoppang.svg',
  },
  {
    id: 'tteoktwisun-set',
    name: '떡튀순 세트 (TteokTwiSun Set)',
    price: 11000,
    photo: 'dish-set.svg',
  },
  {
    id: 'twigim',
    name: '튀김 (Twigim)',
    price: 900,
    photo: 'twigim-in-hand.jpg',
  },
  {
    id: 'ramyeon',
    name: '라면 (Ramyeon)',
    price: 4000,
    photo: 'dish-ramyeon.svg',
  },
  {
    id: 'modum-sundae',
    name: '모듬순대 (Sundae with pork offal)',
    price: 5500,
    photo: 'dish-sundae.svg',
  },
];
