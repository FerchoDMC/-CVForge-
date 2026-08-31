import React from 'react';
import { useCVStore } from '../../stores/useCVStore';
import { Input } from '../../components/ui/Input';
import { User, Mail, Phone, MapPin, Globe, Briefcase, Camera } from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from '../../components/ui/SocialIcons';

export const PersonalSection: React.FC = () => {
  const { currentCV, updatePersonalInfo } = useCVStore();
  const info = currentCV?.personalInfo || {
    firstName: '',
    lastName: '',
    fullName: '',
    headline: '',
    email: '',
    phone: '',
    city: '',
    country: '',
    linkedIn: '',
    gitHub: '',
    portfolio: '',
    website: '',
    photoUrl: '',
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updatePersonalInfo({ photoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header & Optional Photo */}
      <div className="flex items-center gap-5 pb-4 border-b border-slate-800">
        <div className="relative group">
          <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-dashed border-slate-700 flex items-center justify-center overflow-hidden">
            {info.photoUrl ? (
              <img src={info.photoUrl} alt="Foto de Perfil" className="w-full h-full object-cover" />
            ) : (
              <User className="w-8 h-8 text-slate-500" />
            )}
          </div>
          <label className="absolute bottom-0 right-0 p-1.5 bg-indigo-600 hover:bg-indigo-500 rounded-full text-white cursor-pointer shadow-md transition-colors">
            <Camera className="w-3.5 h-3.5" />
            <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
          </label>
        </div>

        <div>
          <h3 className="font-bold text-base text-slate-100">Información Personal</h3>
          <p className="text-xs text-slate-400">Datos de contacto principal y perfil profesional</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Nombre"
          value={info.firstName}
          onChange={(e) => updatePersonalInfo({ firstName: e.target.value })}
          placeholder="Ej. Juan"
          icon={<User className="w-4 h-4" />}
        />

        <Input
          label="Apellido"
          value={info.lastName}
          onChange={(e) => updatePersonalInfo({ lastName: e.target.value })}
          placeholder="Ej. Pérez"
          icon={<User className="w-4 h-4" />}
        />

        <Input
          label="Título Profesional / Cargo"
          value={info.headline}
          onChange={(e) => updatePersonalInfo({ headline: e.target.value })}
          placeholder="Ej. Senior Frontend Developer"
          icon={<Briefcase className="w-4 h-4" />}
          className="sm:col-span-2"
        />

        <Input
          label="Correo Electrónico"
          type="email"
          value={info.email}
          onChange={(e) => updatePersonalInfo({ email: e.target.value })}
          placeholder="juan.perez@ejemplo.com"
          icon={<Mail className="w-4 h-4" />}
        />

        <Input
          label="Teléfono"
          value={info.phone}
          onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
          placeholder="+57 300 123 4567"
          icon={<Phone className="w-4 h-4" />}
        />

        <Input
          label="Ciudad"
          value={info.city}
          onChange={(e) => updatePersonalInfo({ city: e.target.value })}
          placeholder="Ej. Bogotá"
          icon={<MapPin className="w-4 h-4" />}
        />

        <Input
          label="País"
          value={info.country}
          onChange={(e) => updatePersonalInfo({ country: e.target.value })}
          placeholder="Ej. Colombia"
          icon={<MapPin className="w-4 h-4" />}
        />

        <Input
          label="LinkedIn"
          value={info.linkedIn || ''}
          onChange={(e) => updatePersonalInfo({ linkedIn: e.target.value })}
          placeholder="linkedin.com/in/juanperez"
          icon={<LinkedInIcon className="w-4 h-4 text-slate-400" />}
        />

        <Input
          label="GitHub"
          value={info.gitHub || ''}
          onChange={(e) => updatePersonalInfo({ gitHub: e.target.value })}
          placeholder="github.com/juanperez"
          icon={<GitHubIcon className="w-4 h-4 text-slate-400" />}
        />

        <Input
          label="Portfolio / Sitio Web"
          value={info.portfolio || ''}
          onChange={(e) => updatePersonalInfo({ portfolio: e.target.value })}
          placeholder="https://juanperez.dev"
          icon={<Globe className="w-4 h-4" />}
          className="sm:col-span-2"
        />
      </div>
    </div>
  );
};
