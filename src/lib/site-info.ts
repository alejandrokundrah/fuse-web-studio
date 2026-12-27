/**
 * Business details that only the brand owner can supply.
 * Fill these in: the pages update themselves. Anything left empty shows as not yet published.
 */
export const contact = {
 businessName: '',
 email: '',
 /** Include the country code, e.g. +221 … */
 phone: '',
 whatsapp: '',
 address: '',
};

/** Body measurements in centimetres for each size, e.g. { size: 'S', chest: '…', waist: '…', hips: '…' }. */
export const sizeChart: { size: string; chest: string; waist: string; hips: string }[] = [];
