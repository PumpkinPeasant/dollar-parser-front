import type { BankRate, CurrencyOption, FeatureItem } from '@/types/rates'

export const currencyOptions: CurrencyOption[] = [
  { code: 'USD', label: 'Доллар США', icon: '🇺🇸' },
  { code: 'EUR', label: 'Евро', icon: '🇪🇺' },
]

export const bankRates: BankRate[] = [
  {
    bank: 'СберБанк',
    mark: 'С',
    logoTone: 'green',
    rating: '5.0',
    buy: '88,40',
    sell: '92,50',
    updatedAt: '09:30',
  },
  {
    bank: 'Тинькофф Банк',
    mark: 'Т',
    logoTone: 'yellow',
    rating: '4.9',
    buy: '88,35',
    sell: '92,45',
    updatedAt: '09:28',
  },
  {
    bank: 'ВТБ',
    mark: 'В',
    logoTone: 'blue',
    rating: '4.8',
    buy: '88,30',
    sell: '92,40',
    updatedAt: '09:30',
  },
  {
    bank: 'Альфа-Банк',
    mark: 'А',
    logoTone: 'red',
    rating: '4.7',
    buy: '88,25',
    sell: '92,35',
    updatedAt: '09:29',
  },
  {
    bank: 'Газпромбанк',
    mark: 'Г',
    logoTone: 'navy',
    rating: '4.6',
    buy: '88,20',
    sell: '92,30',
    updatedAt: '09:28',
  },
  {
    bank: 'Райффайзенбанк',
    mark: 'Р',
    logoTone: 'black',
    rating: '4.5',
    buy: '88,15',
    sell: '92,25',
    updatedAt: '09:27',
  },
  {
    bank: 'Совкомбанк',
    mark: 'С',
    logoTone: 'cyan',
    rating: '4.4',
    buy: '88,10',
    sell: '92,20',
    updatedAt: '09:26',
  },
  {
    bank: 'МКБ',
    mark: 'М',
    logoTone: 'pink',
    rating: '4.3',
    buy: '88,05',
    sell: '92,15',
    updatedAt: '09:25',
  },
]

export const features: FeatureItem[] = [
  {
    icon: 'bars',
    title: 'Актуальные курсы',
    text: 'Информация обновляется в режиме реального времени',
  },
  {
    icon: 'shield',
    title: 'Надежные данные',
    text: 'Курсы берутся с официальных сайтов банков',
  },
  {
    icon: 'clock',
    title: 'Экономьте время и деньги',
    text: 'Сравнивайте курсы и выбирайте выгодное предложение',
  },
]
