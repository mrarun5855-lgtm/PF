// Static mock data (no backend). Replace with API later.
export const VALID_TRRN = '2510101004387';

export const MOCK_DETAILS = [
  ['TRRN Number', '2510101004387'],
  ['Challan Status', 'Payment Confirmed'],
  ['Challan Generated On', '04-OCT-2025 16:59:12'],
  ['Establishment ID', 'DLCPM1537406000'],
  ['Establishment Name', 'THEOCTOPUS BUSINESS SERVICES PRIVATE LIMITED'],
  ['Challan Type', 'Monthly Contribution'],
  ['Wage Month', 'AUG-2025'],
  ['Total Amount(Rs.)', '3,40,545'],
  ['Account-1 Amount(Rs.)', '215350'],
  ['Account-2 Amount(Rs.)', '6709'],
  ['Account-10 Amount(Rs.)', '111777'],
  ['Account-21 Amount(Rs.)', '6709'],
  ['Account-22 Amount(Rs.)', '0'],
  ['Payment Confirmation Bank', 'HDFC Bank'],
  ['CRN', '240101025010359'],
  ['Presentation Date', '10-OCT-2025'],
  ['Realization Date', ''],
  ['Date of Credit', '10-OCT-2025'],
];

// Receipt (PDF) data. "Generated On" and "Page" are produced at download time.
export const RECEIPT = {
  trrn: '2510101004387',
  status: 'Payment Confirmed',
  challanGeneratedOn: '04-OCT-2025 16:59:12',
  estId: 'DLCPM1537406000',
  estName: 'THEOCTOPUS BUSINESS SERVICES PRIVATE LIMITED',
  challanType: 'Monthly Contribution',
  wageMonth: 'AUG-2025',
  total: '3,40,545',
  accounts: [
    ['Account-1 Amount (Rs) :', '2,11,497', '1,738', '2,115'],
    ['Account-2 Amount (Rs) :', '6,589', '54', '66'],
    ['Account-10 Amount (Rs) :', '1,09,777', '902', '1,098'],
    ['Account-21 Amount (Rs) :', '6,589', '54', '66'],
    ['Account-22 Amount (Rs) :', '0', '0', '0'],
  ],
  bank: 'HDFC Bank',
  crn: '240101025010359',
  paymentDate: '10-OCT-2025',
  paymentType: 'Full',
};
