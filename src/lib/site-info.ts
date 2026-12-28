/**
 * Business details that only the brand owner can supply.
 * Fill these in: the pages update themselves. Anything left empty shows as not yet published.
 */
export const contact = {
 businessName: '',
 email: 'fuse.wearhq@gmail.com',
 /** Include the country code, e.g. +221 … */
 phone: '+221 76 955 48 29',
 whatsapp: '',
 address: 'Dakar, Senegal',
};

export const socials = [
 { name: 'Instagram', handle: '@fusewearhq', url: 'https://www.instagram.com/fusewearhq' },
 { name: 'TikTok', handle: '@fusewearhq', url: 'https://www.tiktok.com/@fusewearhq' },
];

type SizeRow = { size: string; chest: string; waist: string; hips: string };

/** Body measurements in centimetres, confirmed by the brand owner. */
export const sizeCharts: Record<'women' | 'men', SizeRow[]> = {
 women: [
  { size: 'XS', chest: '80–84', waist: '62–66', hips: '88–92' },
  { size: 'S', chest: '84–88', waist: '66–70', hips: '92–96' },
  { size: 'M', chest: '88–94', waist: '70–76', hips: '96–102' },
  { size: 'L', chest: '94–100', waist: '76–82', hips: '102–108' },
  { size: 'XL', chest: '100–107', waist: '82–89', hips: '108–115' },
 ],
 men: [
  { size: 'XS', chest: '82–88', waist: '70–76', hips: '84–90' },
  { size: 'S', chest: '88–96', waist: '76–84', hips: '90–98' },
  { size: 'M', chest: '96–104', waist: '84–92', hips: '98–106' },
  { size: 'L', chest: '104–112', waist: '92–100', hips: '106–114' },
  { size: 'XL', chest: '112–124', waist: '100–112', hips: '114–122' },
 ],
};
