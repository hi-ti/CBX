// DRAFT wording. The client must check and approve every line before launch.
type Block = string | string[]; // a paragraph, or a list
export type Policy = { title: string; intro: string; description: string; updated: string; sections: { title: string; body: Block[] }[]; help: { title: string; text: string; button: string; message: string } };
import { site } from './site';

const updated = 'date to be added'; // PLACEHOLDER

export const warranty: Policy = {
  title: 'Warranty', updated, intro: 'Every battery comes with its maker’s warranty. Here is what it covers and how to claim.',
  description: 'What a battery warranty covers, what it does not, and how to claim with help from Car Battery Xpress.',
  sections: [
    { title: 'What you get', body: ['The number of months is on the product page and on your warranty card. The maker of the battery decides the terms.'] },
    { title: 'Free replacement and part payment', body: ['Many warranties have two parts. In the first, a faulty battery is replaced free. In the second, you pay part of the price of a new one.', 'Your warranty card shows how many months each part lasts.'] },
    { title: 'What is not covered', body: ['Check your warranty card for the full list. Common examples are:', ['Damage from an accident, a fall or fire', 'Wrong wiring or a faulty charging system', 'A missing or changed serial number', 'Using the battery for something it was not made for']] },
    { title: 'How to claim', body: ['Message us on WhatsApp with these three things:', ['Your bill', 'Your warranty card', 'A photo of the serial number on the battery'], 'We will tell you the next step and help you through the maker’s process.'] },
    { title: 'How long it takes', body: ['The maker tests the battery before deciding. This usually takes 00 days.'] },
  ],
  help: { title: 'Need to make a claim?', text: 'Have your bill and warranty card ready.', button: 'Start a claim', message: 'Hello, I need help with a warranty claim. I will send my bill, warranty card and a photo of the serial number.' },
};

export const returns: Policy = {
  title: 'Returns and refunds', updated, intro: 'What to do if something is wrong with your order, or you change your mind.',
  description: 'How returns, refunds and cancellations work at Car Battery Xpress.',
  sections: [
    { title: 'Check it at fitting', body: ['Look at the brand, model and size before we fit the battery. If anything is wrong, tell us then and we will sort it out.'] },
    { title: 'If we sent the wrong battery', body: ['We will replace it with the right one or refund you in full. You will not pay for delivery.'] },
    { title: 'If you change your mind', body: ['You can return an unused battery within 00 days. It must not have been fitted, and you need the bill and original packaging.'] },
    { title: 'If it stops working', body: ['A fault after fitting is covered by the maker’s warranty. See the [warranty page](/warranty/) for how to claim.'] },
    { title: 'Your old battery', body: ['If you return a battery bought with exchange, the value of your old battery is taken off the refund.'] },
    { title: 'When you get your money', body: ['We send refunds within 00 days, using the way you paid.'] },
    { title: 'Cancelling an order', body: ['You can cancel free of charge until we set off. Message or call us as early as you can.'] },
  ],
  help: { title: 'Something wrong with your order?', text: 'Send us your name and a photo of the bill.', button: 'Get help', message: 'Hello, something is wrong with my order. My name is: ' },
};

export const privacy: Policy = {
  title: 'Privacy', updated, intro: 'What we collect when you use this site or message us, and what we do with it.',
  description: 'What Car Battery Xpress collects when you use this site or message us, and what we do with it.',
  sections: [
    { title: 'What this site collects', body: ['The forms on this site open WhatsApp with your answers filled in. Nothing is sent to us until you press send in WhatsApp.',
      ...(site.analyticsId ? ['We use Google Analytics to count visits and taps on the WhatsApp and call buttons. It sets cookies on your device. We never send it what you type in the forms.'] : [])] },
    { title: 'What you share with us', body: ['When you message or call, we may ask for:', ['Your name and phone number', 'Your address, for delivery and fitting', 'Your car, inverter or battery details', 'Photos you choose to send']] },
    { title: 'How we use it', body: ['We use it to give you a price, deliver and fit your battery, and help with warranty claims. We do not sell it.'] },
    { title: 'Who else sees it', body: ['WhatsApp handles your messages under its own privacy policy. We may share your bill and battery details with the maker if you make a warranty claim.'] },
    { title: 'How long we keep it', body: ['We keep order details for 00 months, so we can help with warranty claims.'] },
    { title: 'Your choices', body: [`You can ask us what we hold about you, or ask us to correct or delete it. Message or call us on ${site.phone}.`] },
  ],
  help: { title: 'Question about your details?', text: 'Ask us what we hold, or ask us to delete it.', button: 'Message us', message: 'Hello, I have a question about the details you hold about me.' },
};
