
import { FeeDetail, ApplicabilityMatrixRow } from './types';

export const FEES: FeeDetail[] = [
  {
    id: '1',
    category: 'General Surcharges',
    name: 'Fuel Surcharge',
    description: 'A fuel surcharge is applicable to all packages. DHL eCommerce utilizes an indexed fuel surcharge adjusted monthly.',
    charge: 'Published monthly on DHL website',
    url: 'https://www.dhl.com/us-en/home/ecommerce/business-help-center/surcharge-policies.html'
  },
  {
    id: '2',
    category: 'General Surcharges',
    name: 'Minimum Order Fee',
    description: 'Minimum order value per pick up of $200.00 USD required. Fee assessed if value is not met.',
    charge: 'Difference between $200.00 and pickup order value'
  },
  {
    id: '3',
    category: 'General Surcharges',
    name: 'Paper Invoice',
    description: 'Fee for customers opting for paper invoices instead of electronic.',
    charge: '$10.00 USD per invoice'
  },
  {
    id: '4',
    category: 'Product Upgrades',
    name: 'Product Upgrades (SR&D, Handling, USPS etc)',
    description: 'Upgrades to Priority Mail, Ground Advantage, or equivalent based on package characteristics or selective routing.',
    charge: '$1.20 USD per package'
  },
  {
    id: '5',
    category: 'Dangerous Goods',
    name: 'Lithium Metal/Ion with Equipment',
    description: 'Lithium batteries packed with equipment or stand-alone.',
    charge: '$0.03 USD per package'
  },
  {
    id: '6',
    category: 'Dangerous Goods',
    name: 'Lithium Metal/Ion in Equipment',
    description: 'Lithium batteries contained within equipment.',
    charge: '$0.06 USD per package (Surcharge Waived)'
  },
  {
    id: '7',
    category: 'Dangerous Goods',
    name: 'Limited Quantity Provision',
    description: 'Dangerous goods shipped under limited quantity provision.',
    charge: '$0.06 USD per package (Waived for Int. to Canada)'
  },
  {
    id: '8',
    category: 'Additional Handling',
    name: 'Customs Inspection',
    description: 'Fees for packages not complying with local import regulations.',
    charge: 'Charges vary per country'
  },
  {
    id: '9',
    category: 'Additional Handling',
    name: 'Return Fee',
    description: 'Applied if package is undeliverable or rejected at destination.',
    charge: 'Charges vary per country'
  },
  {
    id: '10',
    category: 'Additional Handling',
    name: 'Peak Surcharge',
    description: 'Sent during specified peak timeframes.',
    charge: 'As published on DHL eCommerce website'
  },
  {
    id: '11',
    category: 'Delivery Area Surcharge',
    name: 'DAS - SmartMail Expedited/Ground',
    description: 'Applied to specific ZIP codes in the US.',
    charge: '$0.70 USD per package'
  },
  {
    id: '12',
    category: 'Delivery Area Surcharge',
    name: 'DAS - SmartMail Plus Expedited/Ground',
    description: 'Applied to specific ZIP codes in the US.',
    charge: '$1.10 USD per package'
  },
  {
    id: '13',
    category: 'Dimensional Surcharges',
    name: 'Non-Qualified Dimension (NQD) - Jan-Sep',
    description: 'Exceeding 1 cubic foot in volume. Weight rounded up to nearest pound.',
    charge: '$2.00 USD per LB'
  },
  {
    id: '14',
    category: 'Dimensional Surcharges',
    name: 'Non-Qualified Dimension (NQD) - Oct-Dec',
    description: 'Exceeding 1 cubic foot in volume. Peak season rate.',
    charge: '$2.50 USD per LB'
  },
  {
    id: '15',
    category: 'Dimensional Surcharges',
    name: 'Nonstandard Fee (22-30" Length)',
    description: 'Length > 22" but <= 30", or Width > 18", or Height > 15", or nonstandard characteristics.',
    charge: '$4.50 USD per package'
  },
  {
    id: '16',
    category: 'Dimensional Surcharges',
    name: 'Nonstandard Fee (> 30" Length)',
    description: 'Length exceeding 30 inches.',
    charge: '$15.50 USD per package'
  },
  {
    id: '17',
    category: 'Dimensional Surcharges',
    name: 'Extra Volume',
    description: 'Volume (LxWxH) exceeding 2 cubic feet.',
    charge: '$24.00 USD per package'
  },
  {
    id: '18',
    category: 'Value Added Services',
    name: 'Signature Confirmation',
    description: 'Optional customer request for signature confirmation on delivery.',
    charge: '$3.95 USD per package'
  }
];

export const APPLICABILITY: ApplicabilityMatrixRow[] = [
  {
    feeName: 'Fuel Surcharge',
    category: 'Applicable to All Products',
    domestic: { parcelExpeditedMax: true, parcelExpedited: true, parcelGround: true, parcelPlusExpedited: true, parcelPlusGround: true, bpmExpedited: true, bpmGround: true, parcelReturn: false },
    international: true
  },
  {
    feeName: 'Minimum Order Fee',
    category: 'Applicable to All Products',
    domestic: { parcelExpeditedMax: true, parcelExpedited: true, parcelGround: true, parcelPlusExpedited: true, parcelPlusGround: true, bpmExpedited: true, bpmGround: true, parcelReturn: false },
    international: true
  },
  {
    feeName: 'Paper Invoice',
    category: 'Applicable to All Products',
    domestic: { parcelExpeditedMax: true, parcelExpedited: true, parcelGround: true, parcelPlusExpedited: true, parcelPlusGround: true, bpmExpedited: true, bpmGround: true, parcelReturn: true },
    international: true
  },
  {
    feeName: 'Selective Routing (SR&D)',
    category: 'Product Upgrades',
    domestic: { parcelExpeditedMax: true, parcelExpedited: true, parcelGround: true, parcelPlusExpedited: true, parcelPlusGround: true, bpmExpedited: true, bpmGround: true, parcelReturn: false },
    international: false
  },
  {
    feeName: 'Dangerous Goods',
    category: 'Additional Handling',
    domestic: { parcelExpeditedMax: true, parcelExpedited: true, parcelGround: true, parcelPlusExpedited: true, parcelPlusGround: true, bpmExpedited: false, bpmGround: false, parcelReturn: false },
    international: true
  },
  {
    feeName: 'Nonstandard Fee',
    category: 'Dimensions',
    domestic: { parcelExpeditedMax: true, parcelExpedited: true, parcelGround: true, parcelPlusExpedited: true, parcelPlusGround: true, bpmExpedited: true, bpmGround: true, parcelReturn: true },
    international: false
  },
  {
    feeName: 'Signature Confirmation',
    category: 'Value Added Services',
    domestic: { parcelExpeditedMax: true, parcelExpedited: true, parcelGround: true, parcelPlusExpedited: true, parcelPlusGround: true, bpmExpedited: true, bpmGround: true, parcelReturn: false },
    international: false
  }
];
