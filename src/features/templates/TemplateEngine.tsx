import React from 'react';
import type { CVProfile } from '../../models/cv';
import { MinimalTemplate } from './MinimalTemplate';
import { ProfessionalTemplate } from './ProfessionalTemplate';
import { ModernTemplate } from './ModernTemplate';
import { DeveloperTemplate } from './DeveloperTemplate';

interface TemplateEngineProps {
  cv: CVProfile;
  templateId?: string;
}

export const TemplateEngine: React.FC<TemplateEngineProps> = ({ cv, templateId }) => {
  const activeId = templateId || cv.selectedTemplateId || 'minimal';

  switch (activeId) {
    case 'professional':
      return <ProfessionalTemplate cv={cv} />;
    case 'modern':
      return <ModernTemplate cv={cv} />;
    case 'developer':
      return <DeveloperTemplate cv={cv} />;
    case 'minimal':
    default:
      return <MinimalTemplate cv={cv} />;
  }
};
