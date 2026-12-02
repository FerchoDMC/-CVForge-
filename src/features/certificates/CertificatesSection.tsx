import React, { useState } from 'react';
import { useCVStore } from '../../stores/useCVStore';
import type { Certification } from '../../models/cv';
import { extractTextFromPDFBlob } from '../../services/pdf/pdfParser';
import { parseCertificateTextHeuristic } from '../../services/extraction/certificateParser';
import { CertificateReviewModal } from './CertificateReviewModal';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Award, Upload, FileText, Trash2, ShieldCheck, CheckCircle, AlertTriangle, Plus } from 'lucide-react';

export const CertificatesSection: React.FC = () => {
  const { currentCV, addCertification, removeCertification } = useCVStore();
  const certsList = currentCV?.certifications || [];

  const [isProcessing, setIsProcessing] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [extractedCandidate, setExtractedCandidate] = useState<Partial<Certification> | null>(null);
  const [candidateConfidence, setCandidateConfidence] = useState<number>(0);
  const [dragActive, setDragActive] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const processFile = async (file: File) => {
    if (!file || file.type !== 'application/pdf') {
      setErrorMessage('Por favor selecciona un archivo PDF válido.');
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);
    try {
      const extractedText = await extractTextFromPDFBlob(file);
      const result = parseCertificateTextHeuristic(extractedText);

      setExtractedCandidate({
        title: result.title,
        issuer: result.issuer || '',
        recipient: result.recipient || '',
        issueDate: result.issueDate || '',
        duration: result.duration || '',
        credentialId: result.credentialId || '',
        verificationUrl: result.verificationUrl || '',
      });
      setCandidateConfidence(result.confidence);
      setReviewModalOpen(true);
    } catch (err: unknown) {
      console.error(err);
      const msg = err instanceof Error ? err.message : 'Ocurrió un error al intentar extraer el texto del certificado PDF.';
      setErrorMessage(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleManualAdd = () => {
    setExtractedCandidate({
      title: '',
      issuer: '',
      recipient: '',
      issueDate: '',
      duration: '',
      credentialId: '',
      verificationUrl: '',
    });
    setCandidateConfidence(100);
    setReviewModalOpen(true);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
            <Award className="w-4 h-4 text-indigo-400" />
            <span>Certificados & Documentos PDF</span>
          </h3>
          <p className="text-xs text-slate-400">
            Sube tus certificados en PDF para extraer e incorporar automáticamente sus datos
          </p>
        </div>

        <Button size="sm" variant="secondary" onClick={handleManualAdd} icon={<Plus className="w-3.5 h-3.5" />}>
          Agregar Manual
        </Button>
      </div>

      {/* PDF Drag & Drop Upload Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`p-8 rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center gap-3 text-center cursor-pointer ${
          dragActive
            ? 'border-indigo-500 bg-indigo-950/30'
            : 'border-slate-800 hover:border-slate-700 bg-slate-900/40'
        }`}
      >
        <div className="p-3 bg-indigo-950/80 border border-indigo-800/60 rounded-full text-indigo-400 shadow-inner">
          <Upload className="w-6 h-6" />
        </div>

        <div>
          <h4 className="font-semibold text-sm text-slate-200">
            {isProcessing ? 'Procesando Certificado PDF...' : 'Arrastra aquí tus Certificados PDF'}
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            o haz clic para explorar en tu dispositivo (Formatos: .pdf, Máx. 10MB)
          </p>
        </div>

        <label className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg text-xs font-medium cursor-pointer transition-colors mt-1">
          <span>Seleccionar PDF</span>
          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileSelect}
            className="hidden"
            disabled={isProcessing}
          />
        </label>
      </div>

      {/* Error notification banner if any */}
      {errorMessage && (
        <div className="p-4 rounded-lg bg-rose-950/40 border border-rose-800/60 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="flex-1 text-xs text-rose-200">
            <span className="font-semibold block text-rose-300">Error al procesar el archivo:</span>
            {errorMessage}
          </div>
          <button
            onClick={() => setErrorMessage(null)}
            className="text-xs text-rose-400 hover:text-rose-200 cursor-pointer font-bold"
          >
            ×
          </button>
        </div>
      )}

      {/* Review Modal */}
      {extractedCandidate && (
        <CertificateReviewModal
          isOpen={reviewModalOpen}
          onClose={() => setReviewModalOpen(false)}
          extractedData={extractedCandidate}
          confidenceScore={candidateConfidence}
          onConfirm={(finalCert) => addCertification(finalCert)}
        />
      )}

      {/* List of Added Certificates */}
      <div className="flex flex-col gap-3">
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Certificados Incorporados ({certsList.length})
        </h4>

        {certsList.length === 0 ? (
          <div className="p-4 rounded-lg bg-slate-900/30 border border-slate-800/60 text-center text-xs text-slate-500">
            Aún no has agregado ningún certificado
          </div>
        ) : (
          certsList.map((cert) => (
            <div
              key={cert.id}
              className="p-4 rounded-lg bg-slate-900/50 border border-slate-800 flex items-start justify-between gap-4 group hover:border-slate-700 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-950/60 border border-indigo-800/40 rounded-lg text-indigo-400 mt-0.5">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-slate-200">{cert.title}</h5>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {cert.issuer} {cert.duration ? `• ${cert.duration}` : ''}
                  </p>
                  {cert.credentialId && (
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-1 font-mono">
                      <ShieldCheck className="w-3 h-3 text-slate-400" />
                      <span>ID: {cert.credentialId}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Badge
                  variant={cert.confidence >= 80 ? 'emerald' : cert.confidence >= 60 ? 'amber' : 'rose'}
                  icon={cert.confidence >= 80 ? <CheckCircle className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                >
                  {cert.confidence}%
                </Badge>

                <button
                  onClick={() => removeCertification(cert.id)}
                  className="p-1.5 rounded text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
