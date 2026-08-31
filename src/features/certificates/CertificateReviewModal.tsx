import React, { useState } from 'react';
import type { Certification } from '../../models/cv';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Award, CheckCircle, AlertTriangle, Building, Calendar, ShieldCheck, Link2 } from 'lucide-react';

interface CertificateReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  extractedData: Partial<Certification>;
  confidenceScore: number;
  onConfirm: (finalCert: Omit<Certification, 'id'>) => void;
}

export const CertificateReviewModal: React.FC<CertificateReviewModalProps> = ({
  isOpen,
  onClose,
  extractedData,
  confidenceScore,
  onConfirm,
}) => {
  const [form, setForm] = useState<Omit<Certification, 'id'>>({
    title: extractedData.title || '',
    issuer: extractedData.issuer || '',
    recipient: extractedData.recipient || '',
    issueDate: extractedData.issueDate || '',
    expirationDate: extractedData.expirationDate || '',
    duration: extractedData.duration || '',
    credentialId: extractedData.credentialId || '',
    verificationUrl: extractedData.verificationUrl || '',
    confidence: confidenceScore,
    confidenceStatus: confidenceScore >= 80 ? 'high' : confidenceScore >= 60 ? 'medium' : 'low',
    isVerifiedByUser: true,
  });

  const handleConfirm = () => {
    onConfirm(form);
    onClose();
  };

  const getConfidenceBadge = () => {
    if (confidenceScore >= 80) {
      return (
        <Badge variant="emerald" icon={<CheckCircle className="w-3.5 h-3.5" />}>
          Alta Confianza ({confidenceScore}%)
        </Badge>
      );
    }
    if (confidenceScore >= 60) {
      return (
        <Badge variant="amber" icon={<AlertTriangle className="w-3.5 h-3.5" />}>
          Confianza Media ({confidenceScore}%)
        </Badge>
      );
    }
    return (
      <Badge variant="rose" icon={<AlertTriangle className="w-3.5 h-3.5" />}>
        Requiere Revisión ({confidenceScore}%)
      </Badge>
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Revisar Extracción de Certificado PDF"
      subtitle="Verifica y corrige los datos detectados antes de incorporarlos a tu CV"
      maxWidth="lg"
    >
      <div className="flex flex-col gap-5">
        {/* Confidence rating banner */}
        <div className="flex items-center justify-between p-3.5 rounded-lg bg-slate-900 border border-slate-800">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-400" />
            <span className="text-xs font-semibold text-slate-200">Nivel de Confianza de Extracción:</span>
          </div>
          {getConfidenceBadge()}
        </div>

        {/* Fields Form */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Nombre del Certificado"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            icon={<Award className="w-4 h-4" />}
            className="sm:col-span-2"
          />

          <Input
            label="Institución / Emisor"
            value={form.issuer}
            onChange={(e) => setForm({ ...form, issuer: e.target.value })}
            icon={<Building className="w-4 h-4" />}
          />

          <Input
            label="Persona Certificada"
            value={form.recipient || ''}
            onChange={(e) => setForm({ ...form, recipient: e.target.value })}
          />

          <Input
            label="Fecha de Emisión"
            value={form.issueDate || ''}
            onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
            icon={<Calendar className="w-4 h-4" />}
          />

          <Input
            label="Duración / Horas"
            value={form.duration || ''}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
            placeholder="Ej. 40 Horas"
          />

          <Input
            label="ID de Credencial"
            value={form.credentialId || ''}
            onChange={(e) => setForm({ ...form, credentialId: e.target.value })}
            icon={<ShieldCheck className="w-4 h-4" />}
          />

          <Input
            label="URL de Verificación"
            value={form.verificationUrl || ''}
            onChange={(e) => setForm({ ...form, verificationUrl: e.target.value })}
            icon={<Link2 className="w-4 h-4" />}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
          <Button variant="ghost" onClick={onClose}>
            Descartar
          </Button>
          <Button onClick={handleConfirm} icon={<CheckCircle className="w-4 h-4" />}>
            Aceptar e Incorporar al CV
          </Button>
        </div>
      </div>
    </Modal>
  );
};
