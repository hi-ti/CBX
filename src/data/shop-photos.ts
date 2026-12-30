// Photos of the shop: src/assets/shop/shopfront.jpg, team.jpg and counter.jpg. They appear on their own once added.
import mockup from '../assets/photos/shopfront-mockup.jpg'; // PLACEHOLDER
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/shop/*.{jpg,jpeg,png,webp}', { eager: true });
const find = (name: string) => Object.entries(files).find(([p]) => p.split('/').pop()!.replace(/\.\w+$/, '') === name)?.[1].default;
export const shopfront = find('shopfront') ?? mockup;
export const team = find('team');
export const counter = find('counter');
