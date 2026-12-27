/** All copy, prices and contacts live here. To reuse the site for another homestay, edit this file. */
export const brand = {
  name: 'Jagali Mane',
  kannada: 'ಜಗಲಿ ಮನೆ',
  place: 'Jagali Mane (sample website)',
  whatsapp: '916360082757',
  makers: [
    { name: 'Praveen', phone: '+91 63600 82757', tel: '+916360082757' },
    { name: 'Abhay', phone: '+91 93530 15721', tel: '+919353015721' },
  ],
  maps: 'https://www.google.com/maps/search/?api=1&query=Dandeli%2C+Karnataka',
}

export const nav = [
  { label: 'Rooms', href: '#rooms' },
  { label: 'Food', href: '#food' },
  { label: 'Around us', href: '#around' },
]

/** The opening scroll. `minutes` is the time of day shown on the clock. */
export const day = [
  { image: 'porch-dawn', minutes: 6 * 60, short: '6 am', title: brand.name, text: 'A family homestay in the Malnad hills. Three rooms, home food, and one porch you will not want to leave.' },
  { image: 'porch-noon', minutes: 13 * 60, short: '1 pm', title: 'Lunch, then a nap', text: 'Rice, sambar and palya on a banana leaf. The house goes quiet after that.' },
  { image: 'porch-rain', minutes: 16 * 60, short: '4 pm', title: 'Rain on the tiles', text: 'Hot bajji and strong tea. Nobody goes anywhere, and nobody minds.' },
  { image: 'porch-night', minutes: 20 * 60, short: '8 pm', title: 'Dinner by lamplight', text: 'Akki rotti off the pan, then more stars than you remember.' },
]

export const rooms = [
  { name: 'Jagali room', price: 2400, sleeps: 2, image: 'room-jagali', alt: 'Bedroom with a wide window facing the hills', text: 'Opens straight onto the porch. Double bed, attached bathroom, hot water and no steps.' },
  { name: 'Thota cottage', price: 3200, sleeps: 3, image: 'room-thota', alt: 'Small tiled cottage among areca palms', text: 'On its own inside the areca farm. Birds are the only neighbours.' },
  { name: 'Atta family room', price: 4500, sleeps: 5, image: 'room-atta', alt: 'Attic room with wooden beams and beds along both sides', text: 'The whole attic, under old wooden beams. It is upstairs, so tell us if stairs are hard.' },
]

export const meals = [
  { time: 'Breakfast', food: 'Neer dose, coconut chutney, filter coffee' },
  { time: 'Lunch', food: 'Rice, sambar, palya, kosambari, papad' },
  { time: 'Evening', food: 'Banana buns or bajji with tea' },
  { time: 'Dinner', food: 'Akki rotti, ennegai, curd rice' },
]

export const nearby = [
  { name: 'Areca and pepper farm', distance: 'At the house', image: 'near-farm', alt: 'Path between tall areca palms', text: 'Walk with the family at 7 am and see how areca is grown.' },
  { name: 'Stream for a dip', distance: '10 min walk', image: 'near-stream', alt: 'Shallow forest stream over smooth rocks', text: 'Shallow in winter. Closed to guests in heavy rain.' },
  { name: 'River rafting', distance: '30 min drive', image: 'near-rafting', alt: 'Raft on a river between forested banks', text: 'We can call a rafting operator and book your slot.' },
  { name: 'Forest safari', distance: '45 min drive', image: 'near-safari', alt: 'Misty forest track at dawn', text: 'Leave by 5:30 am. We pack breakfast for you.' },
]

export const faqs = [
  { q: 'When can we check in and out?', a: 'Check in from 12 noon and check out by 10 am. If the room is free, you can come earlier.' },
  { q: 'Is there mobile network and Wi-Fi?', a: 'There is Wi-Fi on the porch. Mobile network is weak inside the rooms.' },
  { q: 'Is it good for children and older people?', a: 'Yes. The Jagali room has no steps. The family room is upstairs, so tell us if someone finds stairs hard.' },
  { q: 'What if we need to cancel?', a: 'Tell us 3 days before and we return your full advance.' },
]
