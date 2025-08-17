export interface DiagnosisResult {
  diseaseName: string;
  confidenceScore: number;
  commonSymptoms: string[];
  commonTreatments:string[];
  tags: string[];
}
