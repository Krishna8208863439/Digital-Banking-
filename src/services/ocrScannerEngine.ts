import { KycDocument } from '../types/banking';

export interface ScanResult {
  extractedData: {
    documentType: string;
    documentNumber: string;
    fullName: string;
    address?: string;
    ifscCode?: string;
    accountNumber?: string;
    expiryDate?: string;
  };
  confidence: number;
  boundingBoxes: Array<{ label: string; x: number; y: number; width: number; height: number }>;
}

export function simulateOcrScan(docType: string): ScanResult {
  const confidence = Math.round(92 + Math.random() * 7);

  if (docType === 'PASSPORT') {
    return {
      extractedData: {
        documentType: 'PASSPORT',
        documentNumber: `P${Math.floor(1000000 + Math.random() * 9000000)}`,
        fullName: 'ALEXANDER JAMES MERCER',
        address: '742 Evergreen Terrace, New York, NY 10001',
        expiryDate: '2032-10-14',
      },
      confidence,
      boundingBoxes: [
        { label: 'Name', x: 15, y: 20, width: 60, height: 12 },
        { label: 'Passport No.', x: 15, y: 40, width: 35, height: 10 },
        { label: 'DOB / Expiry', x: 55, y: 40, width: 35, height: 10 },
        { label: 'MRZ Code', x: 10, y: 80, width: 80, height: 15 },
      ],
    };
  }

  if (docType === 'NATIONAL_ID') {
    return {
      extractedData: {
        documentType: 'NATIONAL_ID',
        documentNumber: `ID-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`,
        fullName: 'ALEXANDER JAMES MERCER',
        address: '742 Evergreen Terrace, New York, NY 10001',
      },
      confidence,
      boundingBoxes: [
        { label: 'National ID', x: 20, y: 15, width: 50, height: 12 },
        { label: 'Full Name', x: 20, y: 35, width: 55, height: 12 },
        { label: 'Address', x: 20, y: 55, width: 70, height: 20 },
      ],
    };
  }

  if (docType === 'CHEQUE') {
    return {
      extractedData: {
        documentType: 'CHEQUE',
        documentNumber: `${Math.floor(100000 + Math.random() * 900000)}`,
        fullName: 'FINCORE AI ECOSYSTEM TRUST',
        ifscCode: 'FINC0009182',
        accountNumber: '4820-9182-3712',
      },
      confidence,
      boundingBoxes: [
        { label: 'Payee Name', x: 25, y: 20, width: 50, height: 10 },
        { label: 'MICR Code', x: 15, y: 75, width: 70, height: 15 },
        { label: 'IFSC & Branch', x: 60, y: 15, width: 30, height: 12 },
      ],
    };
  }

  // UTILITY BILL
  return {
    extractedData: {
      documentType: 'UTILITY_BILL',
      documentNumber: `UTIL-2026-07-${Math.floor(100 + Math.random() * 900)}`,
      fullName: 'ALEX MERCER',
      address: '742 Evergreen Terrace, New York, NY 10001',
      accountNumber: 'ELEC-908129',
    },
    confidence,
    boundingBoxes: [
      { label: 'Biller Name', x: 10, y: 10, width: 45, height: 15 },
      { label: 'Consumer No.', x: 60, y: 10, width: 30, height: 12 },
      { label: 'Address Match', x: 10, y: 45, width: 65, height: 25 },
    ],
  };
}

export function convertScanToKycDoc(scan: ScanResult): KycDocument {
  return {
    id: `KYC-${Math.floor(100 + Math.random() * 900)}`,
    documentType: scan.extractedData.documentType as KycDocument['documentType'],
    documentNumber: scan.extractedData.documentNumber,
    extractedName: scan.extractedData.fullName,
    extractedAddress: scan.extractedData.address,
    extractedIfsc: scan.extractedData.ifscCode,
    confidenceScore: scan.confidence,
    scanDate: new Date().toISOString().split('T')[0],
    verificationStatus: scan.confidence > 90 ? 'VERIFIED' : 'NEEDS_REVIEW',
  };
}
